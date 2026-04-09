'use client';

import React from 'react';

interface ZoneDividerProps {
  zoneName: string;
  zoneIcon: string;
  color: string;
}

export default function ZoneDivider({ zoneName, zoneIcon, color }: ZoneDividerProps) {
  return (
    <div className="relative flex flex-col items-center gap-3 py-8">
      <span
        className="font-orbitron text-[10px] tracking-[4px] uppercase"
        style={{ color, textShadow: `0 0 12px ${color}, 0 0 24px ${color}` }}
      >
        {zoneIcon} {zoneName}
      </span>
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, ${color}, transparent)`,
          boxShadow: `0 0 8px ${color}, 0 0 20px ${color}`,
        }}
      />
    </div>
  );
}
