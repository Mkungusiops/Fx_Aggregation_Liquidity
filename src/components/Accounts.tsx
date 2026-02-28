import React from 'react';
import { Card, Field } from './UI';
import { useDark } from '../DarkModeContext';

const OrganisationAccount = () => {
  const dark = useDark();
  return (
    <div className="grid gap-4 text-sm">
      <div className="grid md:grid-cols-2 gap-3">
        <Field label="Entity" value="Acme Exports Ltd" />
        <Field label="Country" value="Malawi" />
        <Field label="Trust Index" value="92" />
        <Field label="Limits" value="$5m / day" />
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Corridors</div>
        <div className="flex flex-wrap gap-2">
          {["MWK↔MZN", "KES↔ZAR", "MWK↔ZAR"].map(c => <span key={c} className="chip" style={{ background: '#7a4b2a', color: 'white' }}>{c}</span>)}
        </div>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Documents</div>
        <ul className="list-disc pl-6">
          <li>Certificate of Inc • KYC.zip (hash: 0x…91ab)</li>
          <li>Bank Letters (masked)</li>
          <li>ZKP Attestations</li>
        </ul>
      </div>
    </div>
  );
};

const LiquidityAccount = () => {
  const dark = useDark();
  return (
    <div className="grid gap-4 text-sm">
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="LP Name" value="Nairobi FX Desk" />
        <Field label="Auto‑Match" value="Spread ≤ 200 bps" />
        <Field label="Settle" value="≤ 24h" />
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Pools</div>
        <ul className="list-disc pl-6">
          <li>USDT $3.5m → ZMW</li>
          <li>USDC $1.2m → MZN</li>
          <li>USD $0.9m → ZAR</li>
        </ul>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Risk & Yield</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Historical default 0.0% • Avg. net spread 185 bps</div>
      </div>
    </div>
  );
};

const CommodityStakeholder = () => {
  const dark = useDark();
  return (
    <div className="grid gap-4 text-sm">
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="Entity" value="Johannesburg Metals" />
        <Field label="Eligible Assets" value="Gold, Copper" />
        <Field label="Settlement Pref" value="Tokenized (on‑chain)" />
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Collateralization</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Vault certs → tokenization → escrow link → release on fiat confirmation</div>
      </div>
    </div>
  );
};

const Accounts = () => {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <Card title="Organisation Account" subtitle="Profile, corridors, documents, roles & limits">
        <OrganisationAccount />
      </Card>
      <Card title="Liquidity Partner Account" subtitle="Pools, auto‑match rules, yield & risk">
        <LiquidityAccount />
      </Card>
      <Card title="Commodity Stakeholder" subtitle="Assets, collateralization, settlement prefs">
        <CommodityStakeholder />
      </Card>
      <Card title="Wallets & Balances (USDT/USDC)" subtitle="On‑chain addresses & balances">
        <ul className="list-disc pl-6 text-sm">
          <li>USDT (TRC20) • 1,250,000.00 • addr: TBc…9fA</li>
          <li>USDC (Polygon) • 420,000.00 • addr: 0x9f…12Ab</li>
        </ul>
      </Card>
      <Card title="Fiat Accounts & Currencies" subtitle="What this org can transact in">
        <div className="grid md:grid-cols-2 gap-2">
          <Field label="Permitted Currencies" value="MWK, MZN, ZMW, ZAR, KES, USD" />
          <Field label="Primary Bank (masked)" value="National Bank MW • ****4321" />
        </div>
        <ul className="list-disc pl-6 mt-2 text-sm">
          <li>MWK Account • ****7712</li>
          <li>USD Account • ****8823</li>
          <li>ZAR Account • ****1911</li>
        </ul>
      </Card>
    </section>
  );
};

export default Accounts;
