import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExamIntegrityQuestionBankEditCard } from './ExamIntegrityQuestionBankEditCard';

describe('ExamIntegrityQuestionBankEditCard', () => {
  it('shows matching authoring controls for a matching question', () => {
    const html = renderToString(
      <ExamIntegrityQuestionBankEditCard
        initialValues={{
          content: 'Match the animals',
          type: 'MATCHING_1',
          difficulty: 'Medium',
          options: [],
          optionImages: [],
          correctAnswer: '',
          points: 2,
          tags: '',
        }}
        onSave={() => {}}
        onCancel={() => {}}
      />,
    ).replace(/<!-- -->/g, '');

    expect(html).toContain('Build your matching question');
    expect(html).toContain('Add prompt');
    expect(html).toContain('Add choice');
  });
});
