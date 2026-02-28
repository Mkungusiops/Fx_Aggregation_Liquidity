import React from 'react';
import { Request } from '../types';
import { useDark } from '../DarkModeContext';

const RequestsTable: React.FC<{ data: Request[] }> = ({ data }) => {
  const dark = useDark();
  return (
    <div className="overflow-x-auto">
      <table className={`min-w-full rounded-xl ${dark ? "bg-white/5 text-gray-200" : "bg-white/90"}`}>
        <thead>
          <tr className={`text-left text-sm ${dark ? "text-gray-300" : ""}`}>
            <th className="p-3">ID</th>
            <th className="p-3">Amount (USD)</th>
            <th className="p-3">Currency Out</th>
            <th className="p-3">Corridor</th>
            <th className="p-3">Max Settlement</th>
            <th className="p-3">Escrow</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className={`border-t ${dark ? "border-white/10" : "border-gray-200"}`}>
              <td className="p-3 font-medium">{item.id}</td>
              <td className="p-3">${item.amountUsd.toLocaleString()}</td>
              <td className="p-3">{item.currencyOut}</td>
              <td className="p-3">{item.corridor}</td>
              <td className="p-3">{item.maxSettlementHrs}h</td>
              <td className="p-3">
                <span
                  className={`chip ${
                    item.escrowRequired
                      ? dark ? "bg-green-900/50 text-green-300" : "bg-green-100 text-green-800"
                      : dark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {item.escrowRequired ? "Required" : "Optional"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestsTable;
