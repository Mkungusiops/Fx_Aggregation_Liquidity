import React from 'react';
import { Commodity } from '../types';

const CommodityMarket: React.FC<{ data: Commodity[] }> = ({ data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white/90 rounded-xl">
        <thead>
          <tr className="text-left text-sm">
            <th className="p-3">Name</th>
            <th className="p-3">Token</th>
            <th className="p-3">Price Reference</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-t border-gray-200">
              <td className="p-3 font-medium">{item.name}</td>
              <td className="p-3">{item.token}</td>
              <td className="p-3">{item.priceRef}</td>
              <td className="p-3">
                <span
                  className={`chip ${
                    item.eligible
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {item.eligible ? "Eligible" : "Pending"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommodityMarket;