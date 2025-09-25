import React from 'react';
import { Company } from '../types';

const CompanyTile: React.FC<{
  c: Company;
  onOpen: () => void;
  onProfile: () => void;
}> = ({ c, onOpen, onProfile }) => {
  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold">{c.name}</h3>
        <span className="chip bg-black/10">TI: {c.trustIndex}</span>
      </div>
      <div className="mb-3">
        {c.tags.map((tag) => (
          <span key={tag} className="chip bg-[var(--red)] text-white mr-1">
            {tag}
          </span>
        ))}
      </div>
      <div className="text-sm mb-3">
        <div>Corridors: {c.corridors.join(", ")}</div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onOpen}
          className="btn btn-primary text-xs py-1 px-3"
        >
          Open Deal Room
        </button>
        <button
          onClick={onProfile}
          className="btn text-xs py-1 px-3 bg-black/5 hover:bg-black/10"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default CompanyTile;