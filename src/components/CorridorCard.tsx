import React from 'react';
import { Corridor } from '../types';

const CorridorCard: React.FC<{ c: Corridor }> = ({ c }) => {
  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold">{c.pair}</h3>
        <span className="chip bg-black/10">{c.premiumBps} bps</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
        <div
          className="bg-[var(--red)] h-2 rounded-full"
          style={{ width: `${c.activity}%` }}
        ></div>
      </div>
      <div className="text-xs mt-1 text-right">Activity: {c.activity}%</div>
    </div>
  );
};

export default CorridorCard;