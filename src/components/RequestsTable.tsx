import React from 'react';
import { Request } from '../types';

const RequestsTable: React.FC<{ data: Request[] }> = ({ data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white/90 rounded-xl">
        <thead>
          <tr className="text-left text-sm">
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
            <tr key={item.id} className="border-t border-gray-200">
              <td className="p-3 font-medium">{item.id}</td>
              <td className="p-3">${item.amountUsd.toLocaleString()}</td>
              <td className="p-3">{item.currencyOut}</td>
              <td className="p-3">{item.corridor}</td>
              <td className="p-3">{item.maxSettlementHrs}h</td>
              <td className="p-3">
                <span
                  className={`chip ${
                    item.escrowRequired
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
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