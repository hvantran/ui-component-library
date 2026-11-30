import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Chart } from './Chart';

describe('Chart', () => {
  it('renders donut chart with legend, percentages, and center value', () => {
    const html = renderToString(
      <Chart
        type="donut"
        title="Job Status"
        centerValue={10}
        centerLabel="Jobs"
        data={[
          { label: 'Success', value: 7, color: '#22c55e' },
          { label: 'Failure', value: 3, color: '#ef4444' },
        ]}
      />
    );

    expect(html).toContain('Job Status');
    expect(html).toContain('10');
    expect(html).toContain('Jobs');
    expect(html).toContain('Success');
    expect(html).toContain('(70.0%)');
    expect(html).toContain('Failure');
    expect(html).toContain('(30.0%)');
  });

  it('renders bar chart with hints', () => {
    const html = renderToString(
      <Chart
        type="bar"
        title="Top Failing Actions"
        data={[
          { label: 'Lazada Poller', value: 4, hint: '4 / 8 failed' },
        ]}
      />
    );

    expect(html).toContain('Top Failing Actions');
    expect(html).toContain('Lazada Poller');
    expect(html).toContain('4 / 8 failed');
  });

  it('renders empty message when data is empty', () => {
    const html = renderToString(
      <Chart type="bar" title="Empty Chart" data={[]} emptyMessage="Nothing here" />
    );

    expect(html).toContain('Nothing here');
  });
});
