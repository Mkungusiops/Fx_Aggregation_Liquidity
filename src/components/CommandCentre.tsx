// import React from 'react';
import { Card } from './UI';
// import { Badge } from './Badge';

// Mock components for Command Centre tab
const HeatmapGrid = ({ data, dark }: { data: { id: string; pair: string; activity: number; premiumBps: number }[]; dark: boolean }) => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Corridor Heatmap Visualization</p>
  </div>
);

const SpreadChart = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Price Spread Analytics Chart</p>
  </div>
);

interface Company {
  id: string;
  name: string;
  trustIndex: number;
  corridors: string[];
  tags: string[];
}

const Leaderboard = ({ data }: { data: Company[] }) => (
  <div className="space-y-2">
    {data.slice(0, 3).map((company, idx) => (
      <div key={company.id} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span>{company.name}</span>
        <span className="font-bold">{company.trustIndex}</span>
      </div>
    ))}
  </div>
);

const CommandCentre = () => {
  // Using mock data from the parent component
  const mockCompanies = [
    { id: "C01", name: "Acme Exports Ltd", trustIndex: 92, corridors: ["MWK↔MZN","KES↔ZAR"], tags:["Corporate","Agri"] },
    { id: "C02", name: "Mzuzu Commodities", trustIndex: 88, corridors: ["MWK↔ZAR"], tags:["Commodity","Gold"] },
    { id: "C03", name: "Maputo Remit Co.", trustIndex: 81, corridors: ["MZN↔USD","MZN↔ZAR"], tags:["Remittance","PSP"] },
  ];
  
  const mockCorridors = [
    { id: "CO1", pair: "MWK↔MZN", activity: 78, premiumBps: 240 },
    { id: "CO2", pair: "MWK↔ZAR", activity: 64, premiumBps: 180 },
    { id: "CO3", pair: "ZMW↔CDF", activity: 52, premiumBps: 210 },
  ];
  
  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 grid gap-6">
        <Card title="Corridor Heatmap" subtitle="Activity & spread premiums">
          <HeatmapGrid data={mockCorridors} dark={false} />
        </Card>
        <Card title="Price Spread Analytics" subtitle="Platform vs official vs black market">
          <SpreadChart />
        </Card>
      </div>
      <aside className="grid gap-6">
        <Card title="Trust Index Leaderboard" subtitle="Top counterparties by reliability">
          <Leaderboard data={mockCompanies} />
        </Card>
        <Card title="Real‑Time Alerts" subtitle="Risk & liquidity signals">
          <ul className="text-sm space-y-2">
            {/* <li><Badge color="red"/> Premium spike on MWK↔MZN corridor (+220 bps)</li>
            <li><Badge color="bronze"/> SAF flag: unusual volume from LP‑04</li>
            <li><Badge color="teal"/> Corridor KES↔ZAR liquidity +18% (24h)</li> */}
          </ul>
        </Card>
      </aside>
    </section>
  );
};

export default CommandCentre;