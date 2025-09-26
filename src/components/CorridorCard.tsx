import React from 'react';
import { Corridor } from '../types';

const CorridorCard: React.FC<{ c: Corridor }> = ({ c }) => {
  const color = c.activity > 70 ? "#e11d48" : c.activity > 40 ? "#7a4b2a" : "#0f766e";
  return (
    <div className="rounded-2xl p-4 border border-black/10 bg-white/70 hover:shadow-lg transition">
      <div className="flex items-center justify-between">
        <div className="font-semibold">{c.pair}</div>
        <span className="text-xs" style={{ color }}>{c.activity}%</span>
      </div>
      <div className="text-xs opacity-80">Premium vs official: {c.premiumBps} bps</div>
      <div className="mt-3 h-2 rounded-full overflow-hidden bg-black/10">
        <div className="h-full" style={{ width: `${c.activity}%`, background: color }} />
      </div>
    </div>
  );
};

export default CorridorCard;