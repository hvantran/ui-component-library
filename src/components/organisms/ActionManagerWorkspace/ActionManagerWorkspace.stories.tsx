import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerWorkspace } from './ActionManagerWorkspace';
import { ActionManagerActionItem } from '../ActionManagerCard';

const meta: Meta<typeof ActionManagerWorkspace> = {
  title: 'Organisms/ActionManagerWorkspace',
  component: ActionManagerWorkspace,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof ActionManagerWorkspace>;

const sampleActions: ActionManagerActionItem[] = [
  {
    hash: 'e94c8b2a',
    name: 'Lazada Price Poller',
    status: 'ACTIVE',
    numberOfJobs: 142,
    numberOfSuccessJobs: 139,
    numberOfFailureJobs: 3,
    numberOfPendingJobs: 0,
    numberOfScheduleJobs: 1,
    createdAt: 1700000000,
    isFavorite: true,
    description: 'Monitors electronic product prices and notifies Slack channel.',
  },
  {
    hash: 'a71f3c09',
    name: 'Hasaki Deal Scraper',
    status: 'PAUSED',
    numberOfJobs: 48,
    numberOfSuccessJobs: 36,
    numberOfFailureJobs: 12,
    numberOfPendingJobs: 0,
    numberOfScheduleJobs: 0,
    createdAt: 1700000000,
  },
];

export const Interactive: Story = {
  render: () => {
    const [selectedHash, setSelectedHash] = useState(sampleActions[0].hash);
    return (
      <ActionManagerWorkspace
        actions={sampleActions}
        selectedHash={selectedHash}
        onSelectAction={(a) => setSelectedHash(a.hash)}
        onOpenDetail={() => {}}
        recentJobs={[
          { hash: 'j-1', name: 'job-sync-10294', status: 'ACTIVE', executionStatus: 'SUCCESS', startedAt: 1700000000 },
          { hash: 'j-2', name: 'job-sync-10293', status: 'ACTIVE', executionStatus: 'FAILED', startedAt: 1699990000 },
        ]}
        callbacks={{
          onToggleFavorite: () => {},
          onPause: () => {},
          onRestore: () => {},
          onArchive: () => {},
          onExport: () => {},
          onDelete: () => {},
        }}
      />
    );
  },
};
