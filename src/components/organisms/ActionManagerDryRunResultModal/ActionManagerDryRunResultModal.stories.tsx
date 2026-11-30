import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerDryRunResultModal } from './ActionManagerDryRunResultModal';

const meta: Meta<typeof ActionManagerDryRunResultModal> = {
  title: 'Organisms/ActionManagerDryRunResultModal',
  component: ActionManagerDryRunResultModal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerDryRunResultModal>;

export const Loading: Story = {
  args: {
    isOpen: true,
    loading: true,
    result: null,
    onClose: () => {},
  },
};

export const Success: Story = {
  args: {
    isOpen: true,
    loading: false,
    result: {
      jobName: 'lazada-price-poller',
      status: 'SUCCESS',
      elapsedTimeMs: 142,
      result: { matchedItems: 5, minPrice: 199000 },
    },
    onClose: () => {},
  },
};

export const Failure: Story = {
  args: {
    isOpen: true,
    loading: false,
    result: {
      jobName: 'lazada-price-poller',
      status: 'FAILURE',
      elapsedTimeMs: 38,
      errorMessage: 'ReferenceError: payload is not defined',
      stackTrace: 'org.graalvm.polyglot.PolyglotException: ReferenceError: payload is not defined\n\tat <js>.run(Unnamed:4)',
    },
    onClose: () => {},
  },
};
