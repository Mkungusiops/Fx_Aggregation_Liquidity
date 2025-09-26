import React from 'react';
import { Company } from '../types';

const CompanyTile: React.FC<{
  c: Company;
  onOpen: () => void;
  onProfile: () => void;
}> = ({ c, onOpen, onProfile }) => {
  return (
    <div className="rounded-2xl p-4 border border-black/10 bg-white/70 hover:shadow-lg transition flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="font-semibold">{c.name}</div>
        <span className="text-xs opacity-70">Trust {c.trustIndex}</span>
      </div>
      <div className="text-xs opacity-80">Corridors: {c.corridors.join(", ")}</div>
      <div className="flex flex-wrap gap-2">
        {c.tags.map(t => <span key={t} className="chip" style={{ background: "#0f766e", color: "white" }}>{t}</span>)}
      </div>
      <div className="text-xs italic opacity-70">Sensitive data hidden until verified match</div>
      <div className="flex gap-2">
        <button onClick={onOpen} className="px-3 py-2 rounded-xl bg-[var(--black)] text-white text-sm">Open Deal Room</button>
        <button onClick={onProfile} className="px-3 py-2 rounded-xl bg-white text-[var(--black)] border text-sm">View Profile</button>
      </div>
    </div>
  );
};

export default CompanyTile;