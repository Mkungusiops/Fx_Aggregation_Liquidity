import React from 'react';
import { Card } from './UI';
import { useDark } from '../DarkModeContext';

const TransactionFlow = () => {
  const dark = useDark();
  const steps = [
    { k: 'Request', d: 'Corporate posts FX need (anonymized)' },
    { k: 'Match', d: 'AI matches LP offers (price + trust)' },
    { k: 'Escrow', d: 'Stablecoin/fiat locked in smart contract' },
    { k: 'Settlement', d: 'Fiat via PSP / commodity token released' },
    { k: 'Audit', d: 'On-chain record + compliance brief' },
  ];
  return (
    <ol className="grid gap-3">
      {steps.map((s, i) => (
        <li key={s.k} className={`rounded-xl p-3 border flex items-center justify-between ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
          <div>
            <div className="font-semibold">{i + 1}. {s.k}</div>
            <div className={`text-sm ${dark ? "text-gray-400" : "text-black/70"}`}>{s.d}</div>
          </div>
          <span className="chip" style={{ background: '#0f766e', color: 'white' }}>{i < steps.length - 1 ? '→' : '✓'}</span>
        </li>
      ))}
    </ol>
  );
};

const SecurityStack = () => {
  const dark = useDark();
  return (
    <div className="grid gap-3 text-sm">
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">AI Risk & Trust</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Anomaly detection, counterparty graphs, continuous trust scoring</div>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">ZK Attestations</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>PoF/SoF proven without revealing sensitive docs</div>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Audit & Trails</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Signed logs, regulator export, immutable deal hash</div>
      </div>
    </div>
  );
};

const RevenueProcess = () => {
  const dark = useDark();
  const rows = [
    { k: 'Transaction Fee', v: '0.35% of notional' },
    { k: 'Escrow Fee', v: '0.10% (min $500)' },
    { k: 'Subscription', v: '$1,500 / month (pro tier)' },
    { k: 'Listing & Priority', v: '$300 / mo' },
    { k: 'Tokenization', v: '0.20% of asset value' },
    { k: 'API & Reg Portals', v: 'tiered pricing' },
  ];
  return (
    <div className="grid gap-2 text-sm">
      {rows.map(r => (
        <div key={r.k} className={`flex items-center justify-between rounded-lg p-2 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
          <div className="font-medium">{r.k}</div>
          <div className={dark ? "text-gray-400" : "text-black/70"}>{r.v}</div>
        </div>
      ))}
    </div>
  );
};

const ComplianceBrief = () => {
  const dark = useDark();
  return (
    <div className="grid gap-2 text-sm">
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Summary</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Deal hash 0x9f…12ab • Parties masked • Escrow locked • No sanctions hits • PoF/SoF verified (ZK)</div>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Documents</div>
        <ul className="list-disc pl-6">
          <li>KYC.zip (hash) • Bank letters (masked)</li>
          <li>ZKP attestations • OSINT snapshot</li>
        </ul>
      </div>
      <button className="px-3 py-2 rounded-xl bg-black text-white w-max">Export PDF</button>
    </div>
  );
};

const EndToEnd = () => {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 grid gap-6">
        <Card title="End‑to‑End Transaction" subtitle="From request → match → escrow → settlement → audit">
          <TransactionFlow />
        </Card>
        <Card title="Security & Verification" subtitle="AI risk • ZK attestations • audit trail">
          <SecurityStack />
        </Card>
      </div>
      <aside className="grid gap-6">
        <Card title="Revenue in this Flow" subtitle="Where the platform earns">
          <RevenueProcess />
        </Card>
        <Card title="Compliance Bundle" subtitle="Generated brief for regulators & counsel">
          <ComplianceBrief />
        </Card>
      </aside>
    </section>
  );
};

export default EndToEnd;
