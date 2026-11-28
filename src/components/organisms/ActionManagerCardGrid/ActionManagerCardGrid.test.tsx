import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerCardGrid } from './ActionManagerCardGrid';

describe('ActionManagerCardGrid', () => {
  it('renders cards and action count', () => {
    const html = renderToString(
      <ActionManagerCardGrid
        actions={[
          {
            hash: 'act-1',
            name: 'Action One',
            status: 'ACTIVE',
            numberOfJobs: 10,
            numberOfSuccessJobs: 10,
            numberOfFailureJobs: 0,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 0,
          },
        ]}
        totalCount={1}
      />
    );

    expect(html).toContain('Action One');
    expect(html).toContain('1 action');
  });

  it('renders empty state when actions list is empty', () => {
    const html = renderToString(<ActionManagerCardGrid actions={[]} />);
    expect(html).toContain('No actions found');
  });
});
