'use client';

/**
 * InfiniteConveyor — gallery scene: 6 Specimen Boxes along the Z-spine.
 *
 * Mounts ConveyorCamera and all SpecimenBox instances at computed world positions.
 * Passes dive callbacks to PortfolioShell via the useDiveAnimation hook (Phase 6).
 *
 * Per T022 (Phase 4) + T031 (Phase 5).
 */

import { useMemo } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { computeConveyorItems } from '@/lib/conveyorPositions';
import { projects } from '@/data/projects';
import SpecimenBox from './SpecimenBox';
import ConveyorCamera from './ConveyorCamera';

export default function InfiniteConveyor() {
  const conveyorItems = useMemo(() => computeConveyorItems(projects), []);
  const activeProjectIndex = usePortfolioStore((s) => s.activeProjectIndex);
  const visitedProjects = usePortfolioStore((s) => s.visitedProjects);
  const setPendingDiveIndex = usePortfolioStore((s) => s.setPendingDiveIndex);

  const visitedSet = useMemo(() => new Set(visitedProjects), [visitedProjects]);

  return (
    <>
      <ConveyorCamera />

      {conveyorItems.map((item) => {
        const [x, y, z] = item.position;
        return (
          <group key={item.project.id} position={[x, y, z]}>
            <SpecimenBox
              item={item}
              isActive={item.index === activeProjectIndex}
              isVisited={visitedSet.has(item.index)}
              onDive={() => setPendingDiveIndex(item.index)}
            />
          </group>
        );
      })}
    </>
  );
}
