import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ActionManagerStatisticsDashboard } from './ActionManagerStatisticsDashboard';

describe('ActionManagerStatisticsDashboard', () => {
  it('renders aggregated counts, average duration, and failing job details', () => {
    const html = renderToString(
      <ActionManagerStatisticsDashboard
        summary={{
          totalActions: 3,
          totalJobs: 15,
          successJobs: 10,
          failedJobs: 2,
          pendingJobs: 2,
          processingJobs: 1,
          averageElapsedTimeMs: 1450,
          averageElapsedTime: '00:00:01.450',
          recentFailingJobs: [
            {
              jobId: 'job-1',
              jobName: 'Fetch Lazada Price',
              actionId: 'act-1',
              actionName: 'Lazada Poller',
              failureNotes: 'HTTP 503 Service Unavailable',
              elapsedTimeMs: 2100,
              updatedAt: 1700000000000,
            },
          ],
          topFailingActions: [
            {
              actionId: 'act-1',
              actionName: 'Lazada Poller',
              failedJobsCount: 2,
              totalJobsCount: 5,
            },
          ],
        }}
        onRefresh={() => {}}
        onNavigateToJob={() => {}}
        onNavigateToAction={() => {}}
        onNavigateToFailingJobs={() => {}}
      />
    );

    expect(html).toContain('Statistics &amp; Metrics');
    expect(html).toContain('Job Status Distribution');
    expect(html).toContain('Failures by Action');
    expect(html).toContain('00:00:01.450');
    expect(html).toContain('66.7% success rate');
    expect(html).toContain('Fetch Lazada Price');
    expect(html).toContain('HTTP 503 Service Unavailable');
    expect(html).toContain('View Job');
    expect(html).toContain('Inspect failed jobs');
    expect(html).not.toContain('recent-failing-jobs');
    expect(html).not.toContain('top-failing-actions');
  });

  it('renders empty states when no failing jobs or actions exist', () => {
    const html = renderToString(
      <ActionManagerStatisticsDashboard
        summary={{
          totalActions: 1,
          totalJobs: 4,
          successJobs: 4,
          failedJobs: 0,
          pendingJobs: 0,
          processingJobs: 0,
          averageElapsedTimeMs: 500,
          averageElapsedTime: '00:00:00.500',
          recentFailingJobs: [],
          topFailingActions: [],
        }}
      />
    );

    expect(html).toContain('No failing jobs');
    expect(html).toContain('No failing actions');
  });
});
