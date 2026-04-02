/**
 * Computes world-space positions for each Specimen Box along the Infinite Conveyor.
 * Per plan.md Phase 1 and data-model.md ConveyorItem entity.
 *
 * Layout:
 *   - Z-spine runs from z=0 (first box) to z=-(count-1)*SPACING (last box)
 *   - Even-index boxes sit at +SIDE_OFFSET (right of spine)
 *   - Odd-index boxes sit at -SIDE_OFFSET (left of spine)
 *   - All boxes are at y=0
 */

import type { ConveyorItem, Project } from '../data/types';
import { CONVEYOR } from './constants';

/**
 * Compute ConveyorItem array from an ordered project list.
 * The returned array is in the same order as the input; index 0 is the
 * starting position (furthest toward the viewer, z=0).
 */
export function computeConveyorItems(projects: Project[]): ConveyorItem[] {
  const count = projects.length;

  return projects.map((project, index) => {
    const normalizedT = count > 1 ? index / (count - 1) : 0;
    const z = -(index * CONVEYOR.SPACING);
    const x = index % 2 === 0 ? CONVEYOR.SIDE_OFFSET : -CONVEYOR.SIDE_OFFSET;
    const side: 'left' | 'right' = index % 2 === 0 ? 'right' : 'left';

    return {
      project,
      position: [x, 0, z],
      side,
      normalizedT,
      index,
    };
  });
}

/**
 * Convert a galleryProgress value (0–1) to the camera's Z position on the spine.
 * Camera travels from z=0 toward negative Z as progress increases.
 */
export function progressToZ(progress: number, projectCount: number): number {
  return -(progress * (projectCount - 1) * CONVEYOR.SPACING);
}

/**
 * Convert a camera Z position back to a galleryProgress value.
 */
export function zToProgress(z: number, projectCount: number): number {
  const maxZ = (projectCount - 1) * CONVEYOR.SPACING;
  return maxZ > 0 ? Math.max(0, Math.min(1, -z / maxZ)) : 0;
}
