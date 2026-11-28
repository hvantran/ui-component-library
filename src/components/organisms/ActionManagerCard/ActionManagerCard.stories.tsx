import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerCard } from './ActionManagerCard';

const meta: Meta<typeof ActionManagerCard> = {
  title: 'Organisms/ActionManagerCard',
  component: ActionManagerCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerCard>;

export const ActiveHealthy: Story = {
  args: {
    action: {
      hash: 'e94c8b2a',
      name: 'Lazada Price Poller',
      status: 'ACTIVE',
      numberOfJobs: 142,
      numberOfSuccessJobs: 140,
      numberOfFailureJobs: 0,
      numberOfPendingJobs: 2,
      numberOfScheduleJobs: 1,
      createdAt: 1700000000,
      isFavorite: true,
      description: 'Monitors flash sale prices and notifies Slack.',
    },
    callbacks: {
      onToggleFavorite: () => {},
      onPause: () => {},
      onArchive: () => {},
      onExport: () => {},
      onDelete: () => {},
    },
  },
};

export const ActiveCritical: Story = {
  args: {
    action: {
      hash: 'a71f3c09',
      name: 'Hasaki Deal Scraper',
      status: 'ACTIVE',
      numberOfJobs: 48,
      numberOfSuccessJobs: 36,
      numberOfFailureJobs: 12,
      numberOfPendingJobs: 0,
      numberOfScheduleJobs: 1,
      createdAt: 1700000000,
      isFavorite: false,
    },
    callbacks: {
      onToggleFavorite: () => {},
      onPause: () => {},
      onArchive: () => {},
      onExport: () => {},
      onDelete: () => {},
    },
  },
};

export const Paused: Story = {
  args: {
    action: {
      hash: 'c882a10f',
      name: 'Tiki Review Harvester',
      status: 'PAUSED',
      numberOfJobs: 31,
      numberOfSuccessJobs: 31,
      numberOfFailureJobs: 0,
      numberOfPendingJobs: 0,
      numberOfScheduleJobs: 0,
      createdAt: 1700000000,
    },
    callbacks: {
      onRestore: () => {},
      onArchive: () => {},
      onExport: () => {},
      onDelete: () => {},
    },
  },
};
