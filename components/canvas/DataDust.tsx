'use client';

/**
 * DataDust — floating data particles that elongate into motion streaks at
 * high scroll velocity.
 *
 * Particles drift gently in a sine-oscillation field. When scrollVelocity
 * exceeds 0.3, each particle stretches into a short streak along -Z (camera
 * forward direction), creating a motion-parallax / hyperspace feel.
 *
 * Per spec: "Floating data dust particles; on fast scroll they become motion streaks".
 * Per T014: uScrollVelocity uniform drives streak elongation.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface DataDustProps {
  count?: number;
  scrollVelocity: number;
}

const VERT = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  uniform float uTime;
  uniform float uScrollVelocity;

  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Gentle drift — each particle oscillates on its own phase
    pos.x += sin(uTime * aSpeed + aPhase) * 0.3;
    pos.y += cos(uTime * aSpeed * 0.7 + aPhase * 1.3) * 0.2;

    // Streak elongation along -Z at high velocity
    float streak = uScrollVelocity * 2.0;
    pos.z -= streak * aSpeed;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = max(1.0, 2.0 + streak * 3.0);
    gl_Position = projectionMatrix * mvPos;

    vAlpha = 0.15 + 0.05 * sin(uTime * aSpeed + aPhase);
  }
`;

const FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    // Circular point shape
    vec2 coord = gl_PointCoord - 0.5;
    if (length(coord) > 0.5) discard;
    gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha);
  }
`;

export default function DataDust({ count = 200, scrollVelocity }: DataDustProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const targetProgress = usePortfolioStore((s) => s.targetProgress);
  const galleryProgress = usePortfolioStore((s) => s.galleryProgress);

  const { positions, phases, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const sp = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Spread particles in a long tube around the Z-spine
      pos[i * 3 + 0] = (Math.random() - 0.5) * 20; // x: ±10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12; // y: ±6
      pos[i * 3 + 2] = -(Math.random() * 120); // z: 0 to -120
      ph[i] = Math.random() * Math.PI * 2;
      sp[i] = 0.3 + Math.random() * 0.7;
    }
    return { positions: pos, phases: ph, speeds: sp };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    return geo;
  }, [positions, phases, speeds]);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const velocity = Math.abs(targetProgress - galleryProgress);
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    matRef.current.uniforms.uScrollVelocity.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScrollVelocity.value,
      Math.min(velocity * 10, 1),
      0.1
    );
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={{
          uTime: { value: 0 },
          uScrollVelocity: { value: scrollVelocity },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        /* sizeAttenuation handled in vertex shader via gl_PointSize */
      />
    </points>
  );
}
