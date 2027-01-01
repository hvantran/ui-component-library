// @vitest-environment jsdom
import React from 'react';
import { renderToString } from 'react-dom/server';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ExamIntegrityQuestionBankEditCard } from './ExamIntegrityQuestionBankEditCard';

afterEach(cleanup);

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

  it('lets a teacher change the saved coloring setting on an essay image', () => {
    const onSave = vi.fn();
    render(
      <ExamIntegrityQuestionBankEditCard
        initialValues={{
          content: 'Color the picture',
          type: 'ESSAY_SHORT',
          difficulty: 'Medium',
          options: [],
          optionImages: [],
          correctAnswer: '',
          points: 2,
          tags: '',
          imageData: 'data:image/png;base64,abc',
          coloringEnabled: true,
        }}
        onSave={onSave}
        onCancel={() => {}}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Enable picture coloring' }) as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    fireEvent.click(checkbox);
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ coloringEnabled: false }));
  });

  it('does not offer coloring for an image-less essay or a multiple-choice question', () => {
    const initialValues = {
      content: 'Question',
      type: 'ESSAY_LONG',
      difficulty: 'Medium',
      options: [],
      optionImages: [],
      correctAnswer: '',
      points: 1,
      tags: '',
    };
    const { unmount } = render(
      <ExamIntegrityQuestionBankEditCard initialValues={initialValues} onSave={() => {}} onCancel={() => {}} />,
    );
    expect(screen.queryByRole('checkbox', { name: 'Enable picture coloring' })).toBeNull();
    unmount();
    render(
      <ExamIntegrityQuestionBankEditCard
        initialValues={{ ...initialValues, type: 'MCQ', imageData: 'data:image/png;base64,abc' }}
        onSave={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(screen.queryByRole('checkbox', { name: 'Enable picture coloring' })).toBeNull();
  });
});
