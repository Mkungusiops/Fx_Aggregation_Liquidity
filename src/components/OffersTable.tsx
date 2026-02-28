import React from 'react';
import { Offer } from '../types';
import { useDark } from '../DarkModeContext';

const OffersTable: React.FC<{ data: Offer[] }> = ({ data }) => {
  const dark = useDark();
  return (
    <div className="overflow-x-auto">
      <table className={`min-w-full rounded-xl ${dark ? "bg-white/5 text-gray-200" : "bg-white/90"}`}>
        <thead>
          <tr className={`text-left text-sm ${dark ? "text-gray-300" : ""}`}>
            <th className="p-3">LP</th>
            <th className="p-3">Amount (USD)</th>
            <th className="p-3">Currency</th>
            <th className="p-3">Spread</th>
            <th className="p-3">Settlement</th>
            <th className="p-3">Trust</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className={`border-t ${dark ? "border-white/10" : "border-gray-200"}`}>
              <td className="p-3 font-medium">{item.lp}</td>
              <td className="p-3">${item.amountUsd.toLocaleString()}</td>
              <td className="p-3">{item.currencyOut}</td>
              <td className="p-3">{item.spreadBps} bps</td>
              <td className="p-3">{item.settlementHrs}h</td>
              <td className="p-3">
                <div className={`w-12 rounded-full h-2 ${dark ? "bg-white/10" : "bg-gray-200"}`}>
                  <div
                    className="bg-[var(--red)] h-2 rounded-full"
                    style={{ width: `${item.trustIndex}%` }}
                  ></div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OffersTable;
