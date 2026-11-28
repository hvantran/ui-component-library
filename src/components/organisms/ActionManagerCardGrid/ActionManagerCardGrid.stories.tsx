import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerCardGrid } from './ActionManagerCardGrid';

const meta: Meta<typeof ActionManagerCardGrid> = {
  title: 'Organisms/ActionManagerCardGrid',
  component: ActionManagerCardGrid,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerCardGrid>;

export const Default: Story = {
  args: {
    actions: [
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
      },
      {
        hash: 'a71f3c09',
        name: 'Hasaki Deal Scraper',
        status: 'PAUSED',
        numberOfJobs: 48,
        numberOfSuccessJobs: 48,
        numberOfFailureJobs: 0,
        numberOfPendingJobs: 0,
        numberOfScheduleJobs: 0,
        createdAt: 1700000000,
      },
    ],
    totalCount: 2,
  },
};
