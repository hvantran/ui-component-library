import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerDryRunResultModal } from './ActionManagerDryRunResultModal';

describe('ActionManagerDryRunResultModal', () => {
  it('renders loading state when executing dry-run', () => {
    const html = renderToString(
      <ActionManagerDryRunResultModal
        isOpen={true}
        onClose={vi.fn()}
        loading={true}
        result={null}
      />
    );
    expect(html).toContain('Executing dry-run...');
  });

  it('renders formatted output and duration on success', () => {
    const html = renderToString(
      <ActionManagerDryRunResultModal
        isOpen={true}
        onClose={vi.fn()}
        loading={false}
        result={{
          jobName: 'sample-job',
          status: 'SUCCESS',
          result: { count: 42 },
          elapsedTimeMs: 125,
        }}
      />
    );
    expect(html).toContain('sample-job');
    expect(html).toContain('125 ms');
    expect(html).toContain('&quot;count&quot;: 42');
  });

  it('renders error details on failure', () => {
    const html = renderToString(
      <ActionManagerDryRunResultModal
        isOpen={true}
        onClose={vi.fn()}
        loading={false}
        result={{
          jobName: 'failing-job',
          status: 'FAILURE',
          elapsedTimeMs: 42,
          errorMessage: 'ReferenceError: foo is not defined',
          stackTrace: 'java.lang.RuntimeException: boom',
        }}
      />
    );
    expect(html).toContain('ReferenceError: foo is not defined');
    expect(html).toContain('Stack Trace');
  });

  it('renders nothing when closed', () => {
    const html = renderToString(
      <ActionManagerDryRunResultModal
        isOpen={false}
        onClose={vi.fn()}
        loading={false}
        result={null}
      />
    );
    expect(html).toBe('');
  });
});
