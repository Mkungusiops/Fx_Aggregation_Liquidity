import React from 'react';
import { Company } from '../types';
import { MOCK_OFFERS } from '../data';
import { Toggle, Field } from './UI';
import { useDark } from '../DarkModeContext';

export const DealConsole: React.FC<{ selectedCompany: Company | null; escrowOn: boolean }> = ({ selectedCompany, escrowOn }) => {
  const dark = useDark();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className={`lg:col-span-2 rounded-xl p-4 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <h4 className="font-semibold mb-2">Order Book</h4>
        <p className={`text-sm mb-3 ${dark ? "text-gray-400" : "text-black/70"}`}>Live bids/asks across corridors with anonymized counterparties.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {MOCK_OFFERS.slice(0, 6).map(o => (
            <div key={o.id} className={`rounded-lg p-3 border ${dark ? "border-white/10" : ""}`}>
              <div className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>{o.lp}</div>
              <div className="text-sm">{o.amountUsd.toLocaleString()} USD → {o.currencyOut}</div>
              <div className="text-xs">Spread {o.spreadBps} bps • {o.settlementHrs}h • Trust {o.trustIndex}</div>
              <button className="mt-2 px-2 py-1 rounded-lg bg-black text-white text-xs">Quote</button>
            </div>
          ))}
        </div>
      </div>
      <div className={`rounded-xl p-4 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <h4 className="font-semibold mb-2">Deal Settings</h4>
        <div className="text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span>Escrow Required</span>
            <Toggle value={escrowOn} onChange={() => {}} />
          </div>
          <div className="flex items-center justify-between">
            <span>Commodity Collateral</span>
            <span className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>Optional (gold/agri)</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Sensitive Data</span>
            <span className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>Hidden until match</span>
          </div>
        </div>
        <div className={`mt-4 rounded-lg p-3 border ${dark ? "border-white/10" : ""}`}>
          <div className={`text-xs mb-1 ${dark ? "text-gray-500" : "text-black/50"}`}>Counterparty (preview)</div>
          <div className="text-sm font-medium">{selectedCompany?.name || "—"}</div>
          <div className="text-xs">Trust {selectedCompany?.trustIndex ?? "—"}</div>
        </div>
        <button className="mt-4 w-full px-3 py-2 rounded-xl bg-[var(--red)] text-white">Initiate Escrow</button>
      </div>
    </div>
  );
};

export const EscrowContractView: React.FC<{ company: Company | null }> = ({ company }) => {
  const dark = useDark();
  return (
    <div className="grid gap-3 text-sm">
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="Network" value="Polygon" />
        <Field label="Escrow Contract" value="0xA1b…5E9c" />
        <Field label="Asset" value="USDT" />
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="Payer" value="Acme Exports (masked)" />
        <Field label="Payee" value={(company?.name || 'Counterparty') + " (masked)"} />
        <Field label="Amount" value="$1,250,000" />
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">State</div>
        <div className={`text-xs ${dark ? "text-gray-400" : "text-black/70"}`}>Approved → <b>Locked</b> → Released</div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="px-3 py-2 rounded-xl bg-black text-white text-xs">Approve</button>
        <button className="px-3 py-2 rounded-xl bg-[var(--red)] text-white text-xs">Lock</button>
        <button className="px-3 py-2 rounded-xl bg-[#7a4b2a] text-white text-xs">Release</button>
      </div>
    </div>
  );
};

export const CompanyProfile: React.FC<{ company: Company }> = ({ company }) => {
  const dark = useDark();
  return (
    <div className="grid gap-4 text-sm">
      <div className="grid md:grid-cols-3 gap-3">
        <Field label="Name" value={company.name} />
        <Field label="Trust Index" value={String(company.trustIndex)} />
        <Field label="Type" value={company.tags.join(', ')} />
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Corridors</div>
        <div className="flex flex-wrap gap-2">
          {company.corridors.map(c => <span key={c} className="chip" style={{ background: '#0f766e', color: 'white' }}>{c}</span>)}
        </div>
      </div>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Public Snapshot</div>
        <ul className="list-disc pl-6">
          <li>Verified ✓ • Sensitive data hidden</li>
          <li>Latest OSINT: clean • no sanctions/PEP flags</li>
          <li>Recent activity: 3 completed deals (90d)</li>
        </ul>
      </div>
    </div>
  );
};
