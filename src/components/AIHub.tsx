import React from 'react';
import { Card } from './UI';
import { MOCK_COMPANIES, MOCK_OFFERS, MOCK_REQUESTS } from '../data';
import { useDark } from '../DarkModeContext';

const AgentsGrid = () => {
  const dark = useDark();
  const items = [
    { k: 'Matcher', d: 'Routes requests ↔ offers by price/trust', t: 'Agent' },
    { k: 'RiskWatch', d: 'Fraud, PEP, sanctions, velocity anomalies', t: 'Agent' },
    { k: 'DocAI', d: 'Reads KYC docs, extracts fields', t: 'Agent' },
    { k: 'Escrower', d: 'Smart-contract orchestration', t: 'Agent' },
    { k: 'Forecaster', d: 'Corridor liquidity & premium predictions', t: 'Model' },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {items.map(x => (
        <div key={x.k} className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
          <div className="font-semibold">{x.k} <span className={`text-xs ${dark ? "text-gray-500" : "text-black/50"}`}>({x.t})</span></div>
          <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>{x.d}</div>
          <button className="mt-2 px-2 py-1 rounded-lg bg-[var(--red)] text-white text-xs">Run</button>
        </div>
      ))}
    </div>
  );
};

const IntegrationsGrid = () => {
  const dark = useDark();
  const items = [
    'PSPs (cash-in/out)', 'Remitters', 'Stablecoin issuers', 'KYC/AML providers', 'Sanctions lists', 'Chains (ETH/Polygon)', 'Banks (Day 2)'
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-2 text-sm">
      {items.map(i => (
        <div key={i} className={`rounded-lg p-2 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>{i}</div>
      ))}
    </div>
  );
};

const CrawlerPanelCompact = () => {
  const dark = useDark();
  return (
    <div className="grid gap-2 text-xs">
      <div className="flex flex-wrap gap-2">
        {["Company Registry", "Directors/People", "Sanctions/PEP", "News & Media", "Social Media", "Court Filings"].map(k => (
          <span key={k} className="chip" style={{ background: '#0f766e', color: 'white' }}>{k}</span>
        ))}
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Latest Signals</div>
        <ul className="space-y-1">
          <li>✔️ Registry match found for <b>Acme Exports Ltd</b> (Malawi) • reg#: MW‑129033</li>
          <li>✔️ Directors verified • no PEP hits • no OFAC matches</li>
          <li>ℹ️ Media mention: export volumes up 12% (last 90d)</li>
          <li>🔎 Social: CFO LinkedIn active • tenure 4.2y</li>
        </ul>
      </div>
      <button className="px-3 py-2 rounded-xl bg-[var(--red)] text-white w-max">Generate Compliance Brief</button>
    </div>
  );
};

const SelfTests = () => {
  const dark = useDark();
  const tests: { name: string; ok: boolean; note?: string }[] = [
    { name: 'MOCK_COMPANIES present', ok: Array.isArray(MOCK_COMPANIES) && MOCK_COMPANIES.length >= 6, note: '≥6 companies' },
    { name: 'MOCK_OFFERS present', ok: Array.isArray(MOCK_OFFERS) && MOCK_OFFERS.length >= 6, note: '≥6 offers' },
    { name: 'MOCK_REQUESTS present', ok: Array.isArray(MOCK_REQUESTS) && MOCK_REQUESTS.length >= 3, note: '≥3 requests' },
    { name: 'No duplicate IDs (companies)', ok: new Set(MOCK_COMPANIES.map(c => c.id)).size === MOCK_COMPANIES.length },
    { name: 'Each request has candidate within SLA', ok: MOCK_REQUESTS.every(r => MOCK_OFFERS.some(o => o.currencyOut === r.currencyOut && o.settlementHrs <= r.maxSettlementHrs)) },
  ];
  return (
    <div className="grid gap-2">
      {tests.map(t => (
        <div key={t.name} className={`rounded-lg p-2 border ${
          t.ok
            ? dark ? 'bg-green-900/30 border-green-700 text-green-300' : 'bg-green-50 border-green-300'
            : dark ? 'bg-red-900/30 border-red-700 text-red-300' : 'bg-red-50 border-red-300'
        }`}>
          <div className="text-sm font-medium">{t.ok ? 'PASS' : 'FAIL'} • {t.name}</div>
          {t.note && <div className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>{t.note}</div>}
        </div>
      ))}
    </div>
  );
};

const AIHub = () => {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 grid gap-6">
        <Card title="AI Agents" subtitle="Matching • risk • anomaly • document AI">
          <AgentsGrid />
        </Card>
        <Card title="Integrations" subtitle="Banks (Day 2), PSPs, remitters, KYC providers, chains">
          <IntegrationsGrid />
        </Card>
      </div>
      <aside className="grid gap-6">
        <Card title="Crawler Engine" subtitle="Company • people • social • sanctions • news">
          <CrawlerPanelCompact />
        </Card>
        <Card title="Self‑Tests" subtitle="Sanity checks to prevent regressions">
          <SelfTests />
        </Card>
      </aside>
    </section>
  );
};

export default AIHub;
