'use client';

/**
 * Particle name formation effect.
 * 4000 particles animate from random scatter → spelling out "Mohammed".
 *
 * Text target positions are generated off-thread in particleEngine.worker.ts
 * using OffscreenCanvas rasterization. A grid fallback is shown until the
 * worker responds (typically <100 ms, well before the 0.8 s animation delay).
 *
 * Uses BufferGeometry Points + particle.vert.glsl / particle.frag.glsl.
 * GSAP tween on uProgress uniform drives the assembly animation.
 *
 * Per research.md R2 (Pattern C), tasks.md T031/T032.
 *
 * @param isActive      - Whether to trigger the assembly animation
 * @param skipAnimation - Jump to final state immediately (prefers-reduced-motion)
 */

import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import particleVert from '@/lib/shaders/particle.vert.glsl';
import particleFrag from '@/lib/shaders/particle.frag.glsl';
import { PARTICLES } from '@/lib/constants';

const PARTICLE_COUNT = PARTICLES.TEXT_COUNT;
const SCATTER_RADIUS = PARTICLES.SCATTER_RADIUS;

/** Spherical scatter positions generated synchronously on the main thread */
function makeScatterPositions(count: number, radius: number): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    let x, y, z;
    do {
      x = (Math.random() * 2 - 1) * radius;
      y = (Math.random() * 2 - 1) * radius;
      z = (Math.random() * 2 - 1) * radius;
    } while (x * x + y * y + z * z > radius * radius);
    arr[i3] = x;
    arr[i3 + 1] = y;
    arr[i3 + 2] = z;
  }
  return arr;
}

/** Fallback grid target positions — replaced by worker's text rasterization */
function makeGridTargets(count: number): Float32Array {
  const arr = new Float32Array(count * 3);
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    arr[i3] = ((i % cols) / cols) * 20 - 10 + (Math.random() - 0.5) * 0.3;
    arr[i3 + 1] = (Math.floor(i / cols) / rows) * 5 - 2.5 + (Math.random() - 0.5) * 0.3;
    arr[i3 + 2] = (Math.random() - 0.5) * 0.5;
  }
  return arr;
}

interface HeroParticlesProps {
  isActive?: boolean;
  /** Skip assembly tween — jump to final state immediately (prefers-reduced-motion) */
  skipAnimation?: boolean;
}

export default function HeroParticles({
  isActive = true,
  skipAnimation = false,
}: HeroParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const progressRef = useRef({ value: 0 });

  // Synchronous initial data — available immediately
  const scatterPositions = useMemo(() => makeScatterPositions(PARTICLE_COUNT, SCATTER_RADIUS), []);
  const gridTargets = useMemo(() => makeGridTargets(PARTICLE_COUNT), []);
  const sizes = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) a[i] = Math.random() * 0.5 + 0.5;
    return a;
  }, []);
  const delays = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) a[i] = Math.pow(Math.random(), 1.5) * 0.7;
    return a;
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: particleVert,
        fragmentShader: particleFrag,
        uniforms: {
          uProgress: { value: 0 },
          uSize: { value: 3.0 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  // Launch worker to generate real text target positions off-thread.
  // Worker responds before the 0.8 s animation delay elapses, so the
  // bufferAttribute is updated before particles start moving.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const worker = new Worker(new URL('../../workers/particleEngine.worker.ts', import.meta.url));

    worker.onmessage = (e: MessageEvent<{ type: string; positions: Float32Array }>) => {
      if (e.data.type === 'TEXT_TARGETS_READY' && geometryRef.current) {
        // Replace the fallback grid attribute with real text positions
        geometryRef.current.setAttribute(
          'aTargetPosition',
          new THREE.BufferAttribute(e.data.positions, 3)
        );
      }
      worker.terminate();
    };

    worker.onerror = () => worker.terminate();

    worker.postMessage({
      type: 'GENERATE_TEXT_TARGETS',
      count: PARTICLE_COUNT,
      text: 'Mohammed',
      canvasWidth: 512,
      canvasHeight: 128,
    });

    return () => worker.terminate();
  }, []);

  // Assembly animation
  useEffect(() => {
    if (skipAnimation) {
      progressRef.current.value = 1;
      if (material.uniforms.uProgress) material.uniforms.uProgress.value = 1;
      return;
    }
    if (!isActive) return;

    const tween = gsap.to(progressRef.current, {
      value: 1,
      duration: 2.0,
      delay: 0.8, // allows worker to deliver text targets before animation begins
      ease: 'power2.inOut',
      onUpdate: () => {
        if (material.uniforms.uProgress)
          material.uniforms.uProgress.value = progressRef.current.value;
      },
    });

    return () => {
      tween.kill();
    };
  }, [isActive, material, skipAnimation]);

  // Dispose material on unmount
  useEffect(
    () => () => {
      material.dispose();
    },
    [material]
  );

  return (
    <points ref={pointsRef} position={[0, 1, 5]}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute attach="attributes-position" args={[scatterPositions, 3]} />
        <bufferAttribute attach="attributes-aTargetPosition" args={[gridTargets, 3]} />
        <bufferAttribute attach="attributes-aRandomPosition" args={[scatterPositions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aDelay" args={[delays, 1]} />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  );
}
