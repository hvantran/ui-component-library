import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerCreateNotifierModal } from './ActionManagerCreateNotifierModal';

const meta: Meta<typeof ActionManagerCreateNotifierModal> = {
  title: 'Organisms/ActionManagerCreateNotifierModal',
  component: ActionManagerCreateNotifierModal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerCreateNotifierModal>;

export const Open: Story = {
  args: {
    isOpen: true,
    jobName: 'lazada-price-poller',
    topic: 'job-manager-for-lazada-price-poller',
    defaultWebhookUrl: 'https://hooks.slack.com/services/T00/B00/XXX',
    onClose: () => {},
    onSubmit: async () => {},
  },
};
