import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { ExamIntegrityQuestionPickerModal } from './ExamIntegrityQuestionPickerModal';

describe('ExamIntegrityQuestionPickerModal organism', () => {
  it('renders title, inputs, and questions list', () => {
    const html = renderToString(
      <ExamIntegrityQuestionPickerModal
        isOpen
        onClose={() => {}}
        onSubmit={() => {}}
        initialTitle="Midterm Exam"
        initialDurationMin={45}
        page={0}
        totalPages={1}
        onPageChange={() => {}}
        searchText=""
        onSearchChange={() => {}}
        typeFilter=""
        onTypeFilterChange={() => {}}
        questions={[
          {
            id: 'q1',
            questionNumber: 1,
            content: 'Calculate: 5 x 5 = ?',
            type: 'MCQ',
            points: 1,
            truncated: false,
          },
        ]}
      />,
    );

    expect(html).toContain('Select Questions from Bank');
    expect(html).toContain('Calculate: 5 x 5 = ?');
    expect(html).toContain('Midterm Exam');
  });

  it('marks matching questions unavailable for student exams', () => {
    const html = renderToString(
      <ExamIntegrityQuestionPickerModal
        isOpen
        onClose={() => {}}
        questions={[{
          id: 'm1',
          questionNumber: 1,
          content: 'Match the animals',
          type: 'MATCHING_1',
          points: 2,
        }]}
      />,
    );

    expect(html).toContain('Matching questions are not supported in exams');
    expect(html).toMatch(/<button[^>]*disabled[^>]*>[\s\S]*Match the animals/);
  });
});

