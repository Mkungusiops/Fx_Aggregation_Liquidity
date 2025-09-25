import React from 'react';
import { Card } from './UI';

// Mock components for Accounts tab
const BalancePanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Balance & Positions Interface</p>
  </div>
);

const TransactionsPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Transactions & History Interface</p>
  </div>
);

const SettingsPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">Settings & Preferences Interface</p>
  </div>
);

const Accounts = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card title="Balance & Positions" subtitle="Accounts • Wallets • Positions">
        <BalancePanel />
      </Card>
      <Card title="Transactions & History" subtitle="Payments • Receipts • Statements">
        <TransactionsPanel />
      </Card>
      <Card title="Settings & Preferences" subtitle="Notifications • Security • Defaults">
        <SettingsPanel />
      </Card>
    </section>
  );
};

export default Accounts;