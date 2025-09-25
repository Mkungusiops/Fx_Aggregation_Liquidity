import React from 'react';
import { Card } from './UI';

// Mock components for Verification tab
const OnboardingWizard = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Onboarding Wizard Interface</p>
  </div>
);

const ZKPCard = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Zero-Knowledge Proof Attestation Interface</p>
  </div>
);

const CrawlerPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Crawler & Compliance Brief Interface</p>
  </div>
);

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