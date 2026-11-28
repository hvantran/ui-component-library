import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { ActionManagerStatusFilterBar } from './ActionManagerStatusFilterBar';

describe('ActionManagerStatusFilterBar', () => {
  it('renders all lifecycle status tabs with counts', () => {
    const html = renderToString(
      <ActionManagerStatusFilterBar
        activeStatus="ALL"
        onStatusChange={vi.fn()}
        counts={{ ALL: 10, INITIAL: 1, ACTIVE: 4, PAUSED: 2, ARCHIVED: 2, DELETED: 1 }}
      />
    );

    expect(html).toContain('All');
    expect(html).toContain('Initial');
    expect(html).toContain('Active');
    expect(html).toContain('Paused');
    expect(html).toContain('Archived');
    expect(html).toContain('Deleted');
    expect(html).toContain('10');
  });
});
