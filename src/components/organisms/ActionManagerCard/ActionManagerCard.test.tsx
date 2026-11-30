import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionLifecycleButtons, ActionManagerCard, ActionManagerActionItem } from './ActionManagerCard';

const baseAction: ActionManagerActionItem = {
  hash: 'act-1',
  name: 'Lazada Price Poller',
  status: 'ACTIVE',
  numberOfJobs: 100,
  numberOfSuccessJobs: 95,
  numberOfFailureJobs: 5,
  numberOfPendingJobs: 0,
  numberOfScheduleJobs: 1,
  createdAt: 1700000000,
  isFavorite: false,
};

describe('ActionManagerCard', () => {
  it('renders action name, status, job counts, and lifecycle action buttons', () => {
    const html = renderToString(
      <ActionManagerCard
        action={baseAction}
        callbacks={{
          onPause: vi.fn(),
          onArchive: vi.fn(),
          onExport: vi.fn(),
          onDelete: vi.fn(),
          onToggleFavorite: vi.fn(),
        }}
      />
    );
    expect(html).toContain('Lazada Price Poller');
    expect(html).toContain('ACTIVE');
    expect(html).toContain('100');
    expect(html).toContain('95%');
    expect(html).toContain('aria-label="Pause action"');
    expect(html).toContain('aria-label="Archive action"');
    expect(html).toContain('aria-label="Export action"');
    expect(html).toContain('aria-label="Delete action"');
    expect(html).toContain('aria-label="Add to favorites"');
    expect(html).not.toContain('No jobs yet');
  });

  it('renders empty chart state when action has zero jobs', () => {
    const html = renderToString(
      <ActionManagerCard
        action={{
          ...baseAction,
          numberOfJobs: 0,
          numberOfSuccessJobs: 0,
          numberOfFailureJobs: 0,
          numberOfPendingJobs: 0,
        }}
      />
    );
    expect(html).toContain('No jobs yet');
  });

  it('renders Activate for INITIAL and Restore for PAUSED/ARCHIVED/DELETED', () => {
    const initialHtml = renderToString(
      <ActionManagerCard action={{ ...baseAction, status: 'INITIAL' }} callbacks={{ onRestore: vi.fn() }} />
    );
    expect(initialHtml).toContain('aria-label="Activate action"');

    const pausedHtml = renderToString(
      <ActionManagerCard action={{ ...baseAction, status: 'PAUSED' }} callbacks={{ onRestore: vi.fn() }} />
    );
    expect(pausedHtml).toContain('aria-label="Restore action"');
  });

  it('renders non-compact ActionLifecycleButtons with semantic color classes for text and icons', () => {
    const html = renderToString(
      <ActionLifecycleButtons
        action={{ ...baseAction, status: 'PAUSED' }}
        compact={false}
        callbacks={{
          onRestore: vi.fn(),
          onArchive: vi.fn(),
          onExport: vi.fn(),
          onDelete: vi.fn(),
        }}
      />
    );
    expect(html).toContain('text-emerald-600');
    expect(html).toContain('text-indigo-600');
    expect(html).toContain('text-blue-600');
    expect(html).toContain('text-rose-600');
    expect(html).toContain('Restore');
    expect(html).toContain('Archive');
    expect(html).toContain('Export');
    expect(html).toContain('Delete');
  });
});
