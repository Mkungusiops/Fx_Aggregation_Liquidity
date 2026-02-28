import React, { useState } from 'react';
import { Card } from './UI';
import { useDark } from '../DarkModeContext';

const OnboardingWizard = () => {
  const dark = useDark();
  const [step, setStep] = useState(1);
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2 text-sm">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`px-3 py-1 rounded-full ${
            s <= step
              ? 'bg-[var(--black)] text-white'
              : dark ? 'bg-white/10 text-gray-300 border border-white/20' : 'bg-white text-black border'
          }`}>Step {s}</div>
        ))}
      </div>
      {step === 1 && <div className="grid gap-3 text-sm">
        <label className="grid gap-1"><span>Legal Entity Name</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="Acme Exports Ltd" /></label>
        <label className="grid gap-1"><span>Country of Incorporation</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="Malawi" /></label>
      </div>}
      {step === 2 && <div className="grid gap-3 text-sm">
        <label className="grid gap-1"><span>Proof of Funds (hash)</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="0x…" /></label>
        <label className="grid gap-1"><span>Source of Funds (attestation)</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="ZKP reference" /></label>
      </div>}
      {step === 3 && <div className="grid gap-3 text-sm">
        <label className="grid gap-1"><span>Compliance Officer Email</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="compliance@acme.com" /></label>
        <label className="grid gap-1"><span>Preferred Corridors</span><input className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200 placeholder-gray-500" : ""}`} placeholder="MWK↔MZN, KES↔ZAR" /></label>
      </div>}
      {step === 4 && <div className="text-sm"><p className={dark ? "text-gray-400" : "text-black/70"}>Review & Submit. Your verification will generate a Trust Index with continuous monitoring.</p></div>}
      <div className="flex gap-2">
        <button className={`px-3 py-2 rounded-xl border ${dark ? "bg-white/10 border-white/20 text-gray-200" : "bg-white"}`} onClick={() => setStep(s => Math.max(1, s - 1))}>Back</button>
        <button className="px-3 py-2 rounded-xl bg-[var(--red)] text-white" onClick={() => setStep(s => Math.min(4, s + 1))}>{step === 4 ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  );
};

const ZKPCard = () => {
  const dark = useDark();
  return (
    <div className="grid gap-3 text-sm">
      <p>Use zero‑knowledge proofs to validate PoF/SoF without revealing raw documents. Regulators can verify attestations on‑chain.</p>
      <div className={`rounded-lg p-3 border ${dark ? "border-white/10 bg-white/5" : "bg-white/70"}`}>
        <div className="font-semibold mb-1">Attestation Sample</div>
        <div className={`text-xs break-all ${dark ? "text-gray-400" : ""}`}>proof_hash: 0xf7b9…c2a1 • schema: pof_v1 • issuer: RegTechCo • valid_until: 2026‑12‑31</div>
      </div>
      <button className="px-3 py-2 rounded-xl bg-black text-white w-max">Generate ZKP</button>
    </div>
  );
};

const CrawlerPanel = ({ compact }: { compact?: boolean }) => {
  const dark = useDark();
  return (
    <div className={`grid ${compact ? 'gap-2 text-xs' : 'gap-3 text-sm'}`}>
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

const Verification = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card title="Onboarding Wizard" subtitle="KYC/AML • Proof/Source of Funds">
        <OnboardingWizard />
      </Card>
      <Card title="ZKP Attestation" subtitle="Prove without revealing sensitive fields">
        <ZKPCard />
      </Card>
      <Card title="Crawler & Compliance Brief" subtitle="OSINT • social • news digests for legal stamping">
        <CrawlerPanel />
      </Card>
    </section>
  );
};

export default Verification;
