import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExamIntegrityAddQuestionDialog } from './ExamIntegrityAddQuestionDialog';

describe('ExamIntegrityAddQuestionDialog', () => {
  it('shows the matching editor when creating a matching question', () => {
    const html = renderToString(
      <ExamIntegrityAddQuestionDialog
        isOpen
        onClose={() => {}}
        onSubmit={() => {}}
        initialValues={{ type: 'MATCHING_1' }}
      />,
    );

    expect(html).toContain('Build your matching question');
  });
});
