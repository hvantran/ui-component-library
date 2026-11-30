import type { Meta, StoryObj } from '@storybook/react';
import { Chart } from './Chart';

const meta: Meta<typeof Chart> = {
  title: 'Molecules/Chart',
  component: Chart,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Chart>;

export const Donut: Story = {
  args: {
    type: 'donut',
    title: 'Job Execution Status',
    subtitle: 'Distribution across all tracked jobs',
    centerValue: 18,
    centerLabel: 'Total Jobs',
    data: [
      { label: 'Success', value: 12, color: '#22c55e' },
      { label: 'Failure', value: 3, color: '#ef4444' },
      { label: 'Pending', value: 2, color: '#f59e0b' },
      { label: 'Processing', value: 1, color: '#3b82f6' },
    ],
  },
};

export const Bar: Story = {
  args: {
    type: 'bar',
    title: 'Top Failing Actions',
    subtitle: 'Failed jobs per action',
    data: [
      { label: 'Lazada Price Poller', value: 5, color: '#ef4444', hint: '5 / 10 failed' },
      { label: 'Hasaki Sync', value: 2, color: '#f59e0b', hint: '2 / 8 failed' },
      { label: 'Health Check', value: 1, color: '#3b82f6', hint: '1 / 12 failed' },
    ],
  },
};

export const Empty: Story = {
  args: {
    type: 'bar',
    title: 'Top Failing Actions',
    data: [],
    emptyMessage: 'No failures recorded',
  },
};
