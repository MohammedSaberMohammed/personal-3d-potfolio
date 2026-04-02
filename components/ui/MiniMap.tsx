'use client';

/**
 * MiniMap — top-down SVG gallery position indicator.
 *
 * Shows N evenly-spaced dots (one per project) along a horizontal spine.
 * - Active dot: filled #00F0FF
 * - Visited dots: dimmed (opacity 0.35)
 * - Unvisited dots: #555 stroke
 * - Position indicator: small filled diamond that tracks galleryProgress
 *
 * Per spec: "Mini-map: bottom corner, top-down 2D spine view with position dot".
 * Per T016.
 */

interface MiniMapProps {
  projectCount: number;
  progress: number; // 0–1 from galleryProgress
  visitedIndices: number[];
  activeIndex: number;
}

const MAP_WIDTH = 120;
const MAP_HEIGHT = 24;
const DOT_RADIUS = 3;
const SPINE_Y = MAP_HEIGHT / 2;
const SPINE_X_START = 10;
const SPINE_X_END = MAP_WIDTH - 10;
const SPINE_LENGTH = SPINE_X_END - SPINE_X_START;

export default function MiniMap({
  projectCount,
  progress,
  visitedIndices,
  activeIndex,
}: MiniMapProps) {
  const visitedSet = new Set(visitedIndices);
  const progressX = SPINE_X_START + SPINE_LENGTH * progress;

  return (
    <svg
      width={MAP_WIDTH}
      height={MAP_HEIGHT}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      aria-label={`Gallery position: project ${activeIndex + 1} of ${projectCount}`}
      role="img"
    >
      {/* Spine line */}
      <line
        x1={SPINE_X_START}
        y1={SPINE_Y}
        x2={SPINE_X_END}
        y2={SPINE_Y}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth={1}
      />

      {/* Project dots */}
      {Array.from({ length: projectCount }, (_, i) => {
        const x = SPINE_X_START + (SPINE_LENGTH * i) / Math.max(1, projectCount - 1);
        const isActive = i === activeIndex;
        const isVisited = visitedSet.has(i);
        return (
          <circle
            key={i}
            cx={x}
            cy={SPINE_Y}
            r={isActive ? DOT_RADIUS + 1 : DOT_RADIUS}
            fill={isActive ? '#00F0FF' : 'transparent'}
            stroke={isActive ? '#00F0FF' : isVisited ? '#00F0FF' : '#555555'}
            strokeWidth={1}
            opacity={isVisited && !isActive ? 0.35 : 1}
          />
        );
      })}

      {/* Camera position indicator */}
      <polygon
        points={`${progressX},${SPINE_Y - 4} ${progressX + 3},${SPINE_Y} ${progressX},${SPINE_Y + 4} ${progressX - 3},${SPINE_Y}`}
        fill="#00F0FF"
        opacity={0.7}
      />
    </svg>
  );
}
