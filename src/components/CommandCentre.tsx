import React from 'react';
import { Card } from './UI';
import { MOCK_COMPANIES, MOCK_CORRIDORS } from '../data';
import { Company, Corridor } from '../types';
import { useDark } from '../DarkModeContext';

const Badge = ({ color = "red" }: { color?: "red" | "bronze" | "teal" }) => {
  const bg = color === "red" ? "#e11d48" : color === "bronze" ? "#7a4b2a" : "#0f766e";
  return <span className="chip inline-block w-3 h-3 rounded-full mr-2" style={{ background: bg }} />;
};

const HeatmapGrid = ({ data, dark }: { data: Corridor[]; dark: boolean }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
      {data.map(c => {
        const lvl = c.activity;
        const bg = lvl > 75 ? "#e11d48" : lvl > 50 ? "#7a4b2a" : lvl > 25 ? "#0f766e" : dark ? "#1f2937" : "#e5e7eb";
        const color = lvl > 25 ? "white" : dark ? "#d1d5db" : "#111827";
        return (
          <div key={c.id} className="rounded-xl p-3 text-xs" style={{ background: bg, color }}>
            <div className="font-semibold text-[11px] mb-1">{c.pair}</div>
            <div>Activity {c.activity}%</div>
            <div>Premium {c.premiumBps} bps</div>
          </div>
        );
      })}
    </div>
  );
};

const SpreadChart = () => {
  const dark = useDark();
  const rows = [
    { label: "Platform", value: 120 },
    { label: "Official", value: 200 },
    { label: "Black Mkt", value: 380 },
  ];
  const max = Math.max(...rows.map(r => r.value));
  return (
    <div className="grid gap-3">
      {rows.map(r => (
        <div key={r.label} className="flex items-center gap-3">
          <div className="w-24 text-sm">{r.label}</div>
          <div className={`flex-1 h-3 rounded-full overflow-hidden ${dark ? "bg-white/10" : "bg-black/10"}`}>
            <div
              className="h-full"
              style={{
                width: `${(r.value / max) * 100}%`,
                background: r.label === 'Black Mkt' ? '#e11d48' : r.label === 'Official' ? '#7a4b2a' : '#0f766e'
              }}
            />
          </div>
          <div className={`w-16 text-right text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>{r.value} bps</div>
        </div>
      ))}
      <p className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>Lower is better. Platform spreads undercut black market while staying executable.</p>
    </div>
  );
};

const Leaderboard = ({ data }: { data: Company[] }) => {
  const dark = useDark();
  const top = [...data].sort((a, b) => b.trustIndex - a.trustIndex).slice(0, 6);
  return (
    <div className="grid gap-2">
      {top.map((c, i) => (
        <div key={c.id} className={`flex items-center justify-between rounded-lg p-2 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
          <div className="flex items-center gap-2">
            <span className="w-6 text-center font-bold" style={{ color: i < 3 ? '#e11d48' : '#7a4b2a' }}>{i + 1}</span>
            <span className="text-sm font-medium">{c.name}</span>
          </div>
          <span className={`text-xs ${dark ? "text-gray-400" : ""}`}>Trust {c.trustIndex}</span>
        </div>
      ))}
    </div>
  );
};

const CommandCentre = () => {
  const dark = useDark();
  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 grid gap-6">
        <Card title="Corridor Heatmap" subtitle="Activity & spread premiums">
          <HeatmapGrid data={MOCK_CORRIDORS} dark={dark} />
        </Card>
        <Card title="Price Spread Analytics" subtitle="Platform vs official vs black market">
          <SpreadChart />
        </Card>
      </div>
      <aside className="grid gap-6">
        <Card title="Trust Index Leaderboard" subtitle="Top counterparties by reliability">
          <Leaderboard data={MOCK_COMPANIES} />
        </Card>
        <Card title="Real‑Time Alerts" subtitle="Risk & liquidity signals">
          <ul className="text-sm space-y-2">
            <li><Badge color="red" />Premium spike on MWK↔MZN corridor (+220 bps)</li>
            <li><Badge color="bronze" />SAF flag: unusual volume from LP‑04</li>
            <li><Badge color="teal" />Corridor KES↔ZAR liquidity +18% (24h)</li>
          </ul>
        </Card>
      </aside>
    </section>
  );
};

export default CommandCentre;
