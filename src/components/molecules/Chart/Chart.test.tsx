import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Chart } from './Chart';

describe('Chart', () => {
  it('renders Highcharts container for donut chart with title and subtitle', () => {
    const html = renderToString(
      <Chart
        type="donut"
        title="Job Status"
        subtitle="Distribution across jobs"
        centerValue={10}
        centerLabel="Jobs"
        data={[
          { label: 'Success', value: 7, color: '#22c55e' },
          { label: 'Failure', value: 3, color: '#ef4444' },
        ]}
      />
    );

    expect(html).toContain('Job Status');
    expect(html).toContain('Distribution across jobs');
    expect(html).toContain('<div></div>');
    expect(html).not.toContain('No data available');
  });

  it('renders Highcharts container for multi-series column chart', () => {
    const html = renderToString(
      <Chart
        type="column"
        title="Action Breakdown"
        categories={['A1', 'A2']}
        series={[
          { name: 'Success', data: [5, 8] },
          { name: 'Failure', data: [1, 2] },
        ]}
      />
    );

    expect(html).toContain('Action Breakdown');
    expect(html).toContain('<div></div>');
  });

  it('renders empty message when data is empty', () => {
    const html = renderToString(
      <Chart type="bar" title="Empty Chart" data={[]} emptyMessage="Nothing here" />
    );

    expect(html).toContain('Empty Chart');
    expect(html).toContain('Nothing here');
    expect(html).not.toContain('<div></div>');
  });
});
