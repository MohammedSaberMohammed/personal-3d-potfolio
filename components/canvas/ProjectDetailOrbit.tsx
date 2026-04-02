'use client';

/**
 * ProjectDetailOrbit — post-dive expanded detail view.
 *
 * Renders:
 * - Expanded WireframeSculpture at 3× scale
 * - SpatialTextBlock for each content section (title, description, tech, achievements, meta)
 * - LeaderLine connecting each text block to the sculpture
 * - Scroll changes detailSectionIndex → orbital camera GSAP tweens to new vantage
 *
 * Per T040–T042 and spec "Project Detail View" requirements.
 */

import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import WireframeSculpture from './WireframeSculpture';
import SpatialTextBlock from './SpatialTextBlock';
import LeaderLine from './LeaderLine';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { computeConveyorItems } from '@/lib/conveyorPositions';
import { projects } from '@/data/projects';

const conveyorItems = computeConveyorItems(projects);

// Vantage angles (radians) for each content section
const VANTAGE_ANGLES = [0, Math.PI * 0.4, Math.PI * 0.8, Math.PI * 1.2, Math.PI * 1.6];

// Text positions relative to the sculpture centre
const TEXT_POSITIONS: [number, number, number][] = [
  [0, 5, 0], // title — above
  [6, 1, 0], // description — right
  [-6, 0, 2], // technologies — left-front
  [4, -2, 4], // achievements — right-front
  [-3, 3, -4], // meta (year, role, link) — upper-left-back
];

// Leader line targets (offset from centre)
const LEADER_TARGETS: [number, number, number][] = [
  [1, 2, 1],
  [2, 0, 0],
  [-2, 0, 1],
  [1, -1, 2],
  [-1, 1, -2],
];

export default function ProjectDetailOrbit() {
  const { camera } = useThree();
  const activeProjectIndex = usePortfolioStore((s) => s.activeProjectIndex);
  const detailSectionIndex = usePortfolioStore((s) => s.detailSectionIndex);
  const setDetailSectionIndex = usePortfolioStore((s) => s.setDetailSectionIndex);
  const isInDetailView = usePortfolioStore((s) => s.isInDetailView);

  const project = projects[activeProjectIndex];
  const item = conveyorItems[activeProjectIndex];
  const [sculpturePos] = useState<[number, number, number]>(() => {
    if (!item) return [0, 0, 0];
    return [item.position[0], item.position[1], item.position[2]];
  });

  const [hoveredSection, setHoveredSection] = useState<number | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  // Glow ref for GSAP-driven sculpture pulse on text hover (T041)
  const sculptureGlowRef = useRef(0.3);

  // Animate reveal on mount
  useEffect(() => {
    if (!isInDetailView) return;
    const rafId = { current: 0 };
    const start = { t: performance.now() };
    const animate = (now: number) => {
      const p = Math.min(1, (now - start.t) / 800);
      setRevealProgress(p);
      if (p < 1) rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId.current);
  }, [isInDetailView]);

  // Text hover → sculpture pulse (T041)
  useEffect(() => {
    if (hoveredSection !== null) {
      gsap.to(sculptureGlowRef, { current: 1.5, duration: 0.2, ease: 'power2.out' });
    } else {
      gsap.to(sculptureGlowRef, { current: 0.3, duration: 0.3, ease: 'power2.in' });
    }
  }, [hoveredSection]);

  // Scroll inside detail view rotates to next section
  useEffect(() => {
    function onWheel(e: WheelEvent) {
      if (!isInDetailView) return;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = Math.max(0, Math.min(TEXT_POSITIONS.length - 1, detailSectionIndex + dir));
      if (next !== detailSectionIndex) {
        setDetailSectionIndex(next);
        // Tween camera around the sculpture to the new vantage angle
        const cam = camera as THREE.PerspectiveCamera;
        const angle = VANTAGE_ANGLES[next];
        const radius = 10;
        const [sx, sy, sz] = sculpturePos;
        gsap.to(cam.position, {
          x: sx + Math.sin(angle) * radius,
          y: sy + 2,
          z: sz + Math.cos(angle) * radius,
          duration: 0.8,
          ease: 'power2.inOut',
          onUpdate() {
            cam.lookAt(sx, sy, sz);
          },
        });
      }
    }
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [isInDetailView, detailSectionIndex, setDetailSectionIndex, camera, sculpturePos]);

  if (!project || !isInDetailView) return null;

  const sections = [
    { label: 'PROJECT', text: project.name.toUpperCase(), layer: 'title' as const },
    { label: 'OVERVIEW', text: project.tagline, layer: 'mid' as const },
    { label: 'TECH STACK', text: project.technologies.slice(0, 6), layer: 'mid' as const },
    { label: 'ACHIEVEMENTS', text: project.achievements.slice(0, 3), layer: 'foreground' as const },
    {
      label: 'META',
      text: [
        `${project.projectId} · ${project.year}`,
        project.role.split('—')[0].trim(),
        project.url ?? '',
      ],
      layer: 'foreground' as const,
    },
  ];

  const [sx, sy, sz] = sculpturePos;

  return (
    <group position={[sx, sy, sz]}>
      {/* Expanded sculpture at 3× — glowRef allows text hover to pulse intensity */}
      <WireframeSculpture
        shape={project.shape}
        color={hoveredSection !== null ? '#F0F0F0' : project.color}
        size={project.size * 2.5}
        interactionMode="idle"
        glowRef={sculptureGlowRef}
      />

      {/* Spatial text blocks + leader lines */}
      {sections.map((section, i) => {
        const [tx, ty, tz] = TEXT_POSITIONS[i];
        const [lx, ly, lz] = LEADER_TARGETS[i];
        const fromPos = new THREE.Vector3(tx, ty, tz);
        const toPos = new THREE.Vector3(lx, ly, lz);

        return (
          <group key={i}>
            <SpatialTextBlock
              text={section.text}
              label={section.label}
              position={TEXT_POSITIONS[i]}
              depthLayer={section.layer}
              revealProgress={revealProgress}
              onHover={(h) => setHoveredSection(h ? i : null)}
            />
            <LeaderLine fromPosition={fromPos} toPosition={toPos} opacity={revealProgress} />
          </group>
        );
      })}
    </group>
  );
}
