import React from 'react';
import { Card } from './UI';

// Mock components for AI Hub tab
const AssistantsPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">AI Assistants Interface</p>
  </div>
);

const InsightsPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">AI Insights Interface</p>
  </div>
);

const AutomationPanel = () => (
  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
    <p className="text-center text-sm">AI Automation Interface</p>
  </div>
);

const AIHub = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card title="AI Assistants" subtitle="Copilots • Agents • Bots">
        <AssistantsPanel />
      </Card>
      <Card title="AI Insights" subtitle="Analytics • Predictions • Recommendations">
        <InsightsPanel />
      </Card>
      <Card title="AI Automation" subtitle="Workflows • Tasks • Integrations">
        <AutomationPanel />
      </Card>
    </section>
  );
};

export default AIHub;