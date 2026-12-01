import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { Terminal } from './Terminal';

describe('Terminal molecule', () => {
  it('renders title and content in developer terminal style', () => {
    const html = renderToString(
      <Terminal title="Job Output" content='{"count": 42}' />
    );
    expect(html).toContain('Job Output');
    expect(html).toContain('&quot;count&quot;: 42');
    expect(html).toContain('bg-slate-950');
    expect(html).toContain('Copy');
  });

  it('renders emptyText and hides Copy when content is empty', () => {
    const html = renderToString(
      <Terminal title="Job Output" content="" emptyText="No output recorded." />
    );
    expect(html).toContain('No output recorded.');
    expect(html).not.toContain('Copy');
  });

  it('renders error variant styling', () => {
    const html = renderToString(
      <Terminal
        title="Error Details"
        variant="error"
        content="ReferenceError: x is not defined"
      />
    );
    expect(html).toContain('text-rose-300');
    expect(html).toContain('ReferenceError: x is not defined');
  });

  it('hides body when collapsible and defaultExpanded is false', () => {
    const html = renderToString(
      <Terminal
        title="Stack Trace"
        collapsible={true}
        defaultExpanded={false}
        content="at Main.run(Main.java:10)"
      />
    );
    expect(html).toContain('Stack Trace');
    expect(html).not.toContain('at Main.run(Main.java:10)');
  });
});
