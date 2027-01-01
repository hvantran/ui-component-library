// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExamIntegrityQuestionPanel } from './ExamIntegrityQuestionPanel';
import { ExamIntegrityQuestionBankPreviewModal } from '../ExamIntegrityQuestionBankPreviewModal';

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

afterEach(() => {
  cleanup();
});

describe('question image viewer', () => {
  it('opens the full image and restores focus after closing', () => {
    render(
      <ExamIntegrityQuestionPanel
        questionNumber={1}
        questionText="Look at the picture"
        questionType="ESSAY_SHORT"
        imageData="data:image/png;base64,question"
        onAnswerChange={() => {}}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'View full image: Question' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Image preview' });
    expect(within(dialog).getByRole('img').getAttribute('src')).toBe('data:image/png;base64,question');
    const closeButton = within(dialog).getByRole('button', { name: 'Close image preview' });
    expect(closeButton.textContent).toBe('');
    expect(closeButton.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    fireEvent.click(closeButton);
    expect(screen.queryByRole('dialog', { name: 'Image preview' })).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes only the image viewer on Escape inside an existing preview', () => {
    const onClose = vi.fn();
    render(
      <ExamIntegrityQuestionBankPreviewModal
        isOpen
        onClose={onClose}
        questions={[{
          id: 'q1',
          questionText: 'Match the animals',
          questionType: 'MATCHING_1',
          imageData: 'data:image/png;base64,question',
        }]}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'View full image: Question' }));
    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Image preview' }), { key: 'Escape' });

    expect(screen.queryByRole('dialog', { name: 'Image preview' })).toBeNull();
    expect(screen.getByRole('dialog', { name: '' })).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
  });
});
