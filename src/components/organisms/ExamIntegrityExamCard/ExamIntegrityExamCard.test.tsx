import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ExamIntegrityExamCard } from './ExamIntegrityExamCard';

const cardProps = {
  examId: 'exam-1',
  title: 'Math',
  durationSeconds: 1800,
  questionCount: 1,
  totalPoints: 1,
  onPreview: vi.fn(),
  onManageQuestions: vi.fn(),
  onExport: vi.fn(),
  onDelete: vi.fn(),
  onSyncQuestions: vi.fn(),
};

describe('ExamIntegrityExamCard publication action', () => {
  it('places the publication action with the existing card actions', () => {
    const published = renderToStaticMarkup(
      <ExamIntegrityExamCard {...cardProps} status="ACTIVE" onTogglePublication={vi.fn()} />,
    );
    const draft = renderToStaticMarkup(
      <ExamIntegrityExamCard {...cardProps} status="DRAFT" onTogglePublication={vi.fn()} />,
    );

    expect(published).toMatch(/Export JSON.*Unpublish.*Delete/s);
    expect(draft).toMatch(/Export JSON.*Publish.*Delete/s);
  });

  it('disables the action while the publication update is pending', () => {
    const html = renderToStaticMarkup(
      <ExamIntegrityExamCard
        {...cardProps}
        status="DRAFT"
        onTogglePublication={vi.fn()}
        isUpdatingPublication
      />,
    );

    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>(?:(?!<\/button>).)*Publish/s);
  });

  it('distinguishes publishing from unpublishing', () => {
    const draft = renderToStaticMarkup(
      <ExamIntegrityExamCard {...cardProps} status="DRAFT" onTogglePublication={vi.fn()} />,
    );
    const published = renderToStaticMarkup(
      <ExamIntegrityExamCard {...cardProps} status="ACTIVE" onTogglePublication={vi.fn()} />,
    );

    expect(draft).toMatch(/<button[^>]*bg-blue-600[^>]*>(?:(?!<\/button>).)*Publish/s);
    expect(published).toMatch(/<button[^>]*bg-amber-50[^>]*>(?:(?!<\/button>).)*Unpublish/s);
  });
});
