import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExamIntegrityMatchingEditor } from './ExamIntegrityMatchingEditor';

describe('ExamIntegrityMatchingEditor', () => {
  it('renders text, image, and selected correct target', () => {
    const html = renderToString(
      <ExamIntegrityMatchingEditor
        value={{
          leftParts: [{ id: 'l1', text: 'Cat' }],
          rightParts: [{ id: 'r1', text: '', imageData: 'data:image/png;base64,aGVsbG8=' }],
          correctLinks: [{ leftId: 'l1', rightId: 'r1' }],
        }}
        onChange={() => {}}
      />,
    );
    expect(html).toContain('Cat');
    expect(html).toContain('data:image/png;base64,aGVsbG8=');
    expect(html).toContain('value="r1" selected');
  });
});
