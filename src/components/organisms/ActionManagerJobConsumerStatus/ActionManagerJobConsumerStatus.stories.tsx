import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerJobConsumerStatus } from './ActionManagerJobConsumerStatus';

const meta: Meta<typeof ActionManagerJobConsumerStatus> = {
  title: 'Organisms/ActionManagerJobConsumerStatus',
  component: ActionManagerJobConsumerStatus,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerJobConsumerStatus>;

export const ActiveConsumer: Story = {
  args: {
    jobName: 'lazada-price-poller',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: true,
    showLabel: true,
    onViewConfig: () => {},
  },
};

export const MissingConsumerActiveJob: Story = {
  args: {
    jobName: 'hasaki-deal-scraper',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: false,
    showLabel: true,
    onCreateConfig: () => {},
  },
};

export const InactiveJob: Story = {
  args: {
    jobName: 'paused-job',
    jobStatus: 'PAUSED',
    hasActiveConsumer: false,
    showLabel: true,
  },
};
