import type { Meta, StoryObj } from '@storybook/react';
import { Chart } from './Chart';

const meta: Meta<typeof Chart> = {
  title: 'Molecules/Chart',
  component: Chart,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['donut', 'pie', 'bar', 'column', 'line', 'area'],
    },
    height: {
      control: { type: 'range', min: 180, max: 500, step: 20 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Chart>;

export const Donut: Story = {
  args: {
    type: 'donut',
    title: 'Job Execution Status',
    subtitle: 'Distribution across all tracked jobs',
    centerValue: 48,
    centerLabel: 'Total Jobs',
    data: [
      { label: 'Success', value: 36, color: '#22c55e' },
      { label: 'Failure', value: 6, color: '#ef4444' },
      { label: 'Pending', value: 4, color: '#f59e0b' },
      { label: 'Processing', value: 2, color: '#3b82f6' },
    ],
  },
};

export const Pie: Story = {
  args: {
    type: 'pie',
    title: 'Jobs by Category',
    subtitle: 'IO vs CPU workload split',
    data: [
      { label: 'IO Jobs', value: 42, color: '#3b82f6' },
      { label: 'CPU Jobs', value: 18, color: '#8b5cf6' },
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

export const MultiSeriesColumn: Story = {
  args: {
    type: 'column',
    title: 'Action Execution Breakdown',
    subtitle: 'Success vs Failure counts per action',
    yAxisTitle: 'Jobs',
    categories: ['Lazada Poller', 'Hasaki Sync', 'Tiki Scraper', 'Health Check'],
    series: [
      { name: 'Success', data: [14, 18, 9, 25], color: '#22c55e' },
      { name: 'Failure', data: [5, 2, 1, 0], color: '#ef4444' },
      { name: 'Pending', data: [1, 0, 2, 1], color: '#f59e0b' },
    ],
  },
};

export const LineTrend: Story = {
  args: {
    type: 'line',
    title: 'Average Execution Duration',
    subtitle: '7-day trend in milliseconds',
    yAxisTitle: 'Elapsed (ms)',
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    series: [
      { name: 'IO Jobs', data: [1250, 1180, 1420, 1310, 1190, 980, 1050], color: '#3b82f6' },
      { name: 'CPU Jobs', data: [420, 460, 410, 510, 490, 390, 405], color: '#8b5cf6' },
    ],
  },
};

export const AreaThroughput: Story = {
  args: {
    type: 'area',
    title: 'Daily Job Throughput',
    subtitle: 'Completed executions per day',
    yAxisTitle: 'Executions',
    categories: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    series: [
      { name: 'Completed', data: [18, 24, 52, 68, 61, 39], color: '#06b6d4' },
    ],
  },
};

export const StackedColumnOverride: Story = {
  args: {
    type: 'column',
    title: 'Stacked Job Status (Custom Highcharts Options)',
    subtitle: 'Demonstrates full Highcharts.Options override support',
    categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    series: [
      { name: 'Success', data: [40, 45, 52, 48], color: '#22c55e' },
      { name: 'Failure', data: [5, 3, 4, 2], color: '#ef4444' },
    ],
    options: {
      plotOptions: {
        column: {
          stacking: 'normal',
        },
      },
    },
  },
};

export const Empty: Story = {
  args: {
    type: 'bar',
    title: 'Top Failing Actions',
    subtitle: 'When no failures exist',
    data: [],
    emptyMessage: 'No failures recorded',
  },
};
