'use client';

/**
 * FragmentShatter — InstancedMesh of 8 corner fragments that explode outward
 * when the hologram container shatters during "The Dive".
 *
 * Imperative API via ref:
 *   shatterRef.current.trigger(color) → plays shatter animation → calls onComplete
 *
 * Per T032 and research.md Decision 4 (InstancedMesh 8 fragments + GSAP).
 */

import { useRef, useImperativeHandle, forwardRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

export interface FragmentShatterHandle {
  trigger: (color?: string) => void;
}

interface FragmentShatterProps {
  color?: string;
  onComplete?: () => void;
}

const FRAGMENT_COUNT = 8;
const FRAG_SIZE = 0.3;

// Corner directions for the 8 fragments (unit cube corners)
const DIRECTIONS: [number, number, number][] = [
  [-1, -1, -1],
  [1, -1, -1],
  [-1, 1, -1],
  [1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [-1, 1, 1],
  [1, 1, 1],
];

const _matrix = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3(1, 1, 1);
const _quat = new THREE.Quaternion();

const FragmentShatter = forwardRef<FragmentShatterHandle, FragmentShatterProps>(
  function FragmentShatter({ color = '#00F0FF', onComplete }, ref) {
    const meshRef = useRef<THREE.InstancedMesh>(null!);
    const activeRef = useRef(false);

    // Store per-fragment animation state
    const fragState = useMemo(
      () =>
        DIRECTIONS.map((dir) => ({
          pos: new THREE.Vector3(0, 0, 0),
          targetPos: new THREE.Vector3(dir[0] * 3, dir[1] * 3, dir[2] * 3),
          scale: 1,
          rotY: 0,
          opacity: 0,
        })),
      []
    );

    useImperativeHandle(ref, () => ({
      trigger(_triggerColor?: string) {
        if (!meshRef.current) return;
        activeRef.current = true;

        // Reset positions
        for (const f of fragState) {
          f.pos.set(0, 0, 0);
          f.scale = 1.0;
          f.opacity = 1.0;
        }

        // GSAP: each fragment travels outward, spins, then scale→0
        fragState.forEach((frag, i) => {
          const delay = i * 0.05;
          const tl = gsap.timeline({ delay });
          const obj = { x: 0, y: 0, z: 0, scale: 1, rotY: 0 };
          tl.to(obj, {
            x: frag.targetPos.x,
            y: frag.targetPos.y,
            z: frag.targetPos.z,
            scale: 0,
            rotY: Math.PI * (2 + Math.random()),
            duration: 1.2,
            ease: 'power2.out',
            onUpdate() {
              frag.pos.set(obj.x, obj.y, obj.z);
              frag.scale = obj.scale;
              frag.rotY = obj.rotY;
            },
            onComplete() {
              if (i === FRAGMENT_COUNT - 1) {
                activeRef.current = false;
                onComplete?.();
              }
            },
          });
        });
      },
    }));

    useFrame(() => {
      if (!activeRef.current || !meshRef.current) return;
      for (let i = 0; i < FRAGMENT_COUNT; i++) {
        const f = fragState[i];
        _pos.copy(f.pos);
        _scale.setScalar(f.scale);
        _quat.setFromEuler(new THREE.Euler(0, f.rotY, 0));
        _matrix.compose(_pos, _quat, _scale);
        meshRef.current.setMatrixAt(i, _matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    });

    // Parse color
    const matColor = color;

    return (
      <instancedMesh ref={meshRef} args={[undefined, undefined, FRAGMENT_COUNT]}>
        <boxGeometry args={[FRAG_SIZE, FRAG_SIZE, FRAG_SIZE]} />
        <meshBasicMaterial color={matColor} wireframe transparent opacity={0.8} />
      </instancedMesh>
    );
  }
);

export default FragmentShatter;
