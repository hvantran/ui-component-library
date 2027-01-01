// @vitest-environment jsdom
import React from 'react';
import { renderToString } from 'react-dom/server';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ExamIntegrityAddQuestionDialog } from './ExamIntegrityAddQuestionDialog';

afterEach(cleanup);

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

  it('submits the coloring choice for an essay with an image', () => {
    const onSubmit = vi.fn();
    render(
      <ExamIntegrityAddQuestionDialog
        isOpen
        onClose={() => {}}
        onSubmit={onSubmit}
        initialValues={{
          content: 'Color the picture',
          type: 'ESSAY_LONG',
          imageData: 'data:image/png;base64,abc',
        }}
      />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Enable picture coloring' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add Question' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ coloringEnabled: true }));
  });

  it('clears coloring when switching to an ineligible question type', () => {
    const onSubmit = vi.fn();
    render(
      <ExamIntegrityAddQuestionDialog
        isOpen
        onClose={() => {}}
        onSubmit={onSubmit}
        initialValues={{
          content: 'Color the picture',
          type: 'ESSAY_SHORT',
          imageData: 'data:image/png;base64,abc',
        }}
      />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Enable picture coloring' }));
    fireEvent.change(screen.getAllByRole('combobox')[0], { target: { value: 'MCQ' } });
    expect(screen.queryByRole('checkbox', { name: 'Enable picture coloring' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Add Question' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ coloringEnabled: false }));
  });
});
