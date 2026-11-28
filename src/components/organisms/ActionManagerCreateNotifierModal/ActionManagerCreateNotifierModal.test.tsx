import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerCreateNotifierModal } from './ActionManagerCreateNotifierModal';

describe('ActionManagerCreateNotifierModal', () => {
  it('renders notifier configuration form fields when open', () => {
    const html = renderToString(
      <ActionManagerCreateNotifierModal
        isOpen={true}
        jobName="lazada-price-poller"
        topic="job-manager-for-lazada-price-poller"
        defaultWebhookUrl="https://hooks.slack.com/services/test"
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(html).toContain('Create Notifier Configuration');
    expect(html).toContain('lazada-price-poller');
    expect(html).toContain('job-manager-for-lazada-price-poller');
    expect(html).toContain('Slack Webhook URL');
    expect(html).toContain('Create Notifier');
  });

  it('renders nothing when closed', () => {
    const html = renderToString(
      <ActionManagerCreateNotifierModal
        isOpen={false}
        jobName="lazada-price-poller"
        topic="job-manager-for-lazada-price-poller"
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(html).toBe('');
  });
});
