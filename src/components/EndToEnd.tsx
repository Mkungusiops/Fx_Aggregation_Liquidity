import React from 'react';
import { Card } from './UI';

// Mock components for End-to-End tab
const CrossBorderPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Cross-Border Payment Interface</p>
  </div>
);

const TradeFinancePanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Trade Finance Interface</p>
  </div>
);

const SupplyChainPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Supply Chain Interface</p>
  </div>
);

const EndToEnd = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card title="Cross-Border Payment" subtitle="Instant • Secure • Compliant">
        <CrossBorderPanel />
      </Card>
      <Card title="Trade Finance" subtitle="Letters of Credit • Factoring • Forfaiting">
        <TradeFinancePanel />
      </Card>
      <Card title="Supply Chain" subtitle="Tracking • Financing • Automation">
        <SupplyChainPanel />
      </Card>
    </section>
  );
};

export default EndToEnd;