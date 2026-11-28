import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerJobConsumerStatus } from './ActionManagerJobConsumerStatus';

describe('ActionManagerJobConsumerStatus', () => {
  it('renders view config button when hasActiveConsumer is true', () => {
    const html = renderToString(
      <ActionManagerJobConsumerStatus
        jobName="lazada-job"
        jobStatus="ACTIVE"
        hasActiveConsumer={true}
        showLabel={true}
        onViewConfig={vi.fn()}
      />
    );
    expect(html).toContain('View Kafka consumer configuration for lazada-job');
    expect(html).toContain('Active');
  });

  it('renders create notifier button when ACTIVE without consumer', () => {
    const html = renderToString(
      <ActionManagerJobConsumerStatus
        jobName="hasaki-job"
        jobStatus="ACTIVE"
        hasActiveConsumer={false}
        showLabel={true}
        onCreateConfig={vi.fn()}
      />
    );
    expect(html).toContain('Create Kafka notifier for hasaki-job');
    expect(html).toContain('Configure');
  });

  it('renders inactive state when non-ACTIVE without consumer', () => {
    const html = renderToString(
      <ActionManagerJobConsumerStatus
        jobName="paused-job"
        jobStatus="PAUSED"
        hasActiveConsumer={false}
        showLabel={true}
      />
    );
    expect(html).toContain('No active Kafka consumer for paused-job');
    expect(html).toContain('Inactive');
  });
});
