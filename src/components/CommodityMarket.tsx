import React from 'react';
import { Commodity } from '../types';

const CommodityMarket: React.FC<{ data: Commodity[] }> = ({ data }) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {data.map(x => (
        <div key={x.id} className="rounded-lg p-3 border bg-white/70">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{x.name}</div>
            <span className="text-xs opacity-70">{x.token}</span>
          </div>
          <div className="text-xs opacity-80">Eligible: {x.eligible ? "Yes" : "No"}</div>
          <div className="text-xs opacity-80">Price Ref: {x.priceRef}</div>
          <div className="flex gap-2 mt-2">
            <button className="px-2 py-1 rounded-lg bg-black text-white text-xs">List as Collateral</button>
            <button className="px-2 py-1 rounded-lg bg-[var(--red)] text-white text-xs">Settle with {x.token}</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommodityMarket;