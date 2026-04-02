'use client';

/**
 * SpecimenBox — holographic container with wireframe sculpture inside.
 *
 * Renders:
 * - Holographic bounding box (hologram.frag.glsl shader)
 * - WireframeSculpture (the project's geometric primitive)
 * - Project metadata overlay (drei Html): title, PROJ_ID, year, role
 * - Description slide-out on hover (Framer Motion)
 *
 * Ghost-dim visual when isVisited=true (reduced glowIntensity + opacity).
 *
 * Per T029, T030, component-interfaces.md SpecimenBox.
 */

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import WireframeSculpture from './WireframeSculpture';
import type { ConveyorItem } from '@/data/types';
import { CONVEYOR } from '@/lib/constants';

// Hologram shader (inline for now — asset/source import used in WireframeSculpture)
const HOLO_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HOLO_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uGlowIntensity;
  uniform vec3  uColor;
  varying vec2 vUv;

  void main() {
    float dx = min(vUv.x, 1.0 - vUv.x);
    float dy = min(vUv.y, 1.0 - vUv.y);
    float edgeDist = min(dx, dy);

    float cornerProx = (1.0 - smoothstep(0.0, 0.15, dx)) * (1.0 - smoothstep(0.0, 0.15, dy));
    float edgeGlow   = 1.0 - smoothstep(0.0, 0.025, edgeDist);

    float pulse = sin(uTime * 2.0) * 0.15 + 0.85;
    float opacity = edgeGlow * (0.3 + cornerProx * 0.7) * pulse * uGlowIntensity;

    if (opacity < 0.01) discard;
    gl_FragColor = vec4(uColor, opacity);
  }
`;

interface SpecimenBoxProps {
  item: ConveyorItem;
  isActive: boolean;
  isVisited: boolean;
  onDive: () => void;
}

function hexToVec3(hex: string): THREE.Vector3 {
  const n = parseInt(hex.replace('#', ''), 16);
  return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 0xff) / 255, (n & 0xff) / 255);
}

export default function SpecimenBox({
  item,
  isActive: _isActive,
  isVisited,
  onDive,
}: SpecimenBoxProps) {
  const { project } = item;
  const groupRef = useRef<THREE.Group>(null!);
  const holoMatRef = useRef<THREE.ShaderMaterial>(null!);
  const [isHovered, setIsHovered] = useState(false);

  const colorVec = useMemo(() => hexToVec3(project.color), [project.color]);
  const boxSize = CONVEYOR.BOX_SIZE * (project.size / 3);

  const baseGlow = isVisited ? 0.15 : 0.3;
  const targetGlow = isHovered ? 0.9 : baseGlow;

  // Hover scale/Z push
  useFrame(({ clock }) => {
    if (!groupRef.current || !holoMatRef.current) return;

    const targetScale = isHovered ? 1.05 : 1.0;
    const targetZ = isHovered ? 0.5 : 0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1);

    holoMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
    holoMatRef.current.uniforms.uGlowIntensity.value = THREE.MathUtils.lerp(
      holoMatRef.current.uniforms.uGlowIntensity.value,
      targetGlow,
      0.08
    );
  });

  const interactionMode = isHovered ? 'hover' : 'idle';

  return (
    <group ref={groupRef}>
      {/* ── Holographic container box ── */}
      <mesh>
        <boxGeometry args={[boxSize, boxSize, boxSize]} />
        <shaderMaterial
          ref={holoMatRef}
          vertexShader={HOLO_VERT}
          fragmentShader={HOLO_FRAG}
          uniforms={{
            uTime: { value: 0 },
            uGlowIntensity: { value: baseGlow },
            uColor: { value: colorVec },
          }}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ── Wireframe sculpture — ghost-dim when visited ── */}
      <WireframeSculpture
        shape={project.shape}
        color={project.color}
        size={project.size * 0.6}
        interactionMode={interactionMode}
        onHoverChange={(h) => setIsHovered(h)}
        onClick={onDive}
        ghostMode={isVisited}
      />

      {/* ── Project metadata overlay (HTML) ── */}
      <Html
        position={[0, boxSize * 0.7, 0]}
        center
        distanceFactor={12}
        occlude={false}
        style={{ pointerEvents: isHovered ? 'auto' : 'none' }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: isVisited ? 'rgba(245,245,245,0.35)' : '#F5F5F5',
            textAlign: 'center',
            userSelect: 'none',
            transition: 'color 0.3s',
            cursor: 'pointer',
          }}
          onClick={onDive}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          data-cursor-interactive
        >
          <div
            style={{
              fontSize: '18px',
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: project.color,
              textShadow: `0 0 12px ${project.color}66`,
              WebkitTextStroke: '1px currentColor',
              marginBottom: '4px',
            }}
          >
            {project.name.toUpperCase()}
          </div>
          <div style={{ fontSize: '9px', opacity: 0.6, letterSpacing: '0.12em' }}>
            PROJ_ID: {project.projectId} · {project.year} · {project.role.split('—')[0].trim()}
          </div>

          {/* Description slide-out */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ x: -20, opacity: 0, width: 0 }}
                animate={{ x: 0, opacity: 1, width: 'auto' }}
                exit={{ x: -20, opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                style={{
                  marginTop: '8px',
                  maxWidth: '220px',
                  fontSize: '10px',
                  lineHeight: 1.5,
                  color: 'rgba(245,245,245,0.8)',
                  borderLeft: `1px solid ${project.color}`,
                  paddingLeft: '8px',
                  overflow: 'hidden',
                  whiteSpace: 'normal',
                  textAlign: 'left',
                }}
              >
                {project.tagline}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Html>
    </group>
  );
}
