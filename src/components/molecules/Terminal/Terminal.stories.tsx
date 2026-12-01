import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Terminal } from './Terminal';

const meta: Meta<typeof Terminal> = {
  title: 'Molecules/Terminal',
  component: Terminal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Terminal>;

export const Default: Story = {
  args: {
    title: 'Job Output',
    content: JSON.stringify(
      {
        status: 'ok',
        matchedItems: 12,
        minPrice: 199000,
        timestamp: '2026-12-01T00:00:00Z',
      },
      null,
      2
    ),
  },
};

export const Success: Story = {
  args: {
    title: 'Dry-Run Output',
    variant: 'success',
    content: 'Processed 24 records in 142ms.\nPublished 3 notifications.',
  },
};

export const ErrorOutput: Story = {
  args: {
    title: 'Error Details',
    variant: 'error',
    collapsible: true,
    defaultExpanded: true,
    content:
      'ReferenceError: payload is not defined\n  at <js>.run(Unnamed:4)\n  at com.hoatv.action.manager.services.ScriptEngineService.execute(ScriptEngineService.java:58)',
  },
};

export const Empty: Story = {
  args: {
    title: 'Output',
    content: '',
    emptyText: 'No output recorded for this execution.',
  },
};
