import React from 'react';
import { Company } from '../types';
import { useDark } from '../DarkModeContext';

const CompanyTile: React.FC<{
  c: Company;
  onOpen: () => void;
  onProfile: () => void;
}> = ({ c, onOpen, onProfile }) => {
  const dark = useDark();
  return (
    <div className={`rounded-2xl p-4 border hover:shadow-lg transition flex flex-col gap-3 ${
      dark ? "border-white/10 bg-white/5 text-gray-200" : "border-black/10 bg-white/70"
    }`}>
      <div className="flex items-center justify-between">
        <div className="font-semibold">{c.name}</div>
        <span className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>Trust {c.trustIndex}</span>
      </div>
      <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Corridors: {c.corridors.join(", ")}</div>
      <div className="flex flex-wrap gap-2">
        {c.tags.map(t => <span key={t} className="chip" style={{ background: "#0f766e", color: "white" }}>{t}</span>)}
      </div>
      <div className={`text-xs italic ${dark ? "text-gray-500" : "text-black/60"}`}>Sensitive data hidden until verified match</div>
      <div className="flex gap-2">
        <button onClick={onOpen} className="px-3 py-2 rounded-xl bg-[var(--black)] text-white text-sm">Open Deal Room</button>
        <button onClick={onProfile} className={`px-3 py-2 rounded-xl border text-sm ${
          dark ? "bg-white/10 text-gray-200 border-white/20" : "bg-white text-[var(--black)]"
        }`}>View Profile</button>
      </div>
    </div>
  );
};

export default CompanyTile;
