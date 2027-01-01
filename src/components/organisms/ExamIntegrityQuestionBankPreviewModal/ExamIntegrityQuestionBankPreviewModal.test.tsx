import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExamIntegrityQuestionBankPreviewModal } from './ExamIntegrityQuestionBankPreviewModal';

describe('ExamIntegrityQuestionBankPreviewModal', () => {
  it('lets users open a matching question image in preview', () => {
    const html = renderToString(
      <ExamIntegrityQuestionBankPreviewModal
        isOpen
        onClose={() => {}}
        questions={[{
          id: 'q1',
          questionText: 'Match the animals',
          questionType: 'MATCHING_1',
          imageData: 'data:image/png;base64,question',
        }]}
      />,
    );

    expect(html).toContain('aria-label="View full image: Question"');
    expect(html).toContain('src="data:image/png;base64,question"');
  });

  it('shows matching parts in teacher preview', () => {
    const question = {
      id: 'q1',
      questionText: 'Match the animals',
      questionType: 'MATCHING_1',
      matching: {
        leftParts: [{ id: 'l1', text: 'Cat' }],
        rightParts: [{ id: 'r1', text: 'Animal' }],
        correctLinks: [{ leftId: 'l1', rightId: 'r1' }],
      },
    };
    const html = renderToString(
      <ExamIntegrityQuestionBankPreviewModal isOpen onClose={() => {}} questions={[question]} />,
    );

    expect(html).toContain('Cat');
    expect(html).toContain('Animal');
  });
});
