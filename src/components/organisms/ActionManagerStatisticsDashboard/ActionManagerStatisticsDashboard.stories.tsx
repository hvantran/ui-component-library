import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerStatisticsDashboard } from './ActionManagerStatisticsDashboard';

const meta: Meta<typeof ActionManagerStatisticsDashboard> = {
  title: 'Organisms/ActionManagerStatisticsDashboard',
  component: ActionManagerStatisticsDashboard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerStatisticsDashboard>;

export const Default: Story = {
  args: {
    summary: {
      totalActions: 4,
      totalJobs: 18,
      successJobs: 12,
      failedJobs: 3,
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
          failedJobsCount: 3,
          totalJobsCount: 6,
        },
      ],
    },
    loading: false,
  },
};

export const EmptyFailures: Story = {
  args: {
    summary: {
      totalActions: 2,
      totalJobs: 8,
      successJobs: 8,
      failedJobs: 0,
      pendingJobs: 0,
      processingJobs: 0,
      averageElapsedTimeMs: 420,
      averageElapsedTime: '00:00:00.420',
      recentFailingJobs: [],
      topFailingActions: [],
    },
    loading: false,
  },
};

export const Loading: Story = {
  args: {
    summary: null,
    loading: true,
  },
};
