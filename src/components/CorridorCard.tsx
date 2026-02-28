import React from 'react';
import { Corridor } from '../types';
import { useDark } from '../DarkModeContext';

const CorridorCard: React.FC<{ c: Corridor }> = ({ c }) => {
  const dark = useDark();
  const color = c.activity > 70 ? "#e11d48" : c.activity > 40 ? "#7a4b2a" : "#0f766e";
  return (
    <div className={`rounded-2xl p-4 border hover:shadow-lg transition ${
      dark ? "border-white/10 bg-white/5" : "border-black/10 bg-white/70"
    }`}>
      <div className="flex items-center justify-between">
        <div className="font-semibold">{c.pair}</div>
        <span className="text-xs" style={{ color }}>{c.activity}%</span>
      </div>
      <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Premium vs official: {c.premiumBps} bps</div>
      <div className={`mt-3 h-2 rounded-full overflow-hidden ${dark ? "bg-white/10" : "bg-black/10"}`}>
        <div className="h-full" style={{ width: `${c.activity}%`, background: color }} />
      </div>
    </div>
  );
};

export default CorridorCard;
