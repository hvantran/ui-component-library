import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerWorkspace } from './ActionManagerWorkspace';
import { ActionManagerActionItem } from '../ActionManagerCard';

const actions: ActionManagerActionItem[] = [
  {
    hash: 'act-1',
    name: 'Lazada Poller',
    status: 'ACTIVE',
    numberOfJobs: 20,
    numberOfSuccessJobs: 18,
    numberOfFailureJobs: 2,
    numberOfPendingJobs: 0,
    numberOfScheduleJobs: 1,
  },
  {
    hash: 'act-2',
    name: 'Hasaki Scraper',
    status: 'PAUSED',
    numberOfJobs: 10,
    numberOfSuccessJobs: 10,
    numberOfFailureJobs: 0,
    numberOfPendingJobs: 0,
    numberOfScheduleJobs: 0,
  },
];

describe('ActionManagerWorkspace', () => {
  it('renders master list and selected detail panel with recent jobs', () => {
    const html = renderToString(
      <ActionManagerWorkspace
        actions={actions}
        selectedHash="act-1"
        onSelectAction={vi.fn()}
        onOpenDetail={vi.fn()}
        recentJobs={[
          { hash: 'job-1', name: 'job-run-1', status: 'ACTIVE', executionStatus: 'SUCCESS' },
        ]}
      />
    );

    expect(html).toContain('Lazada Poller');
    expect(html).toContain('Hasaki Scraper');
    expect(html).toContain('job-run-1');
    expect(html).toContain('Open Full Action Details');
  });
});
