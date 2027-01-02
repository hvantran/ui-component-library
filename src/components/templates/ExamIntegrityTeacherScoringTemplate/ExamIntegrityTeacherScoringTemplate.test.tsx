// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import {
  ExamIntegrityTeacherScoringTemplate,
  type ExamIntegrityScoringQueueItem,
  type ExamIntegrityScoringDashboard,
} from './ExamIntegrityTeacherScoringTemplate';

afterEach(cleanup);

describe('ExamIntegrityTeacherScoringTemplate', () => {
  const mockQueue: ExamIntegrityScoringQueueItem[] = [
    {
      sessionId: 'session-1',
      examTitle: 'Biology Midterm Exam',
      studentId: 'student-alex-01',
      pendingEssayCount: 1,
      totalEarned: 6.5,
      totalMax: 10.0,
      submittedAt: '2026-10-17T08:30:00Z',
    },
  ];

  const mockDashboard: ExamIntegrityScoringDashboard = {
    sessionId: 'session-1',
    examTitle: 'Biology Midterm Exam',
    finalScore10: 6.5,
    scores: [
      {
        questionId: 'q-1',
        questionNumber: 1,
        questionText: 'Explain photosynthesis.',
        questionType: 'ESSAY',
        maxPoints: 5.0,
        earnedPoints: 3.5,
        studentAnswer: 'Plants absorb sunlight.',
        correctAnswer: 'Plants convert light into chemical energy.',
        status: 'PENDING_REVIEW',
      },
    ],
  };

  it('displays the submitted picture drawing for manual grading', () => {
    const dashboard = {
      ...mockDashboard,
      scores: [{
        ...mockDashboard.scores[0],
        questionImageData: 'image',
        pictureDrawing: { strokes: [{ color: '#ff0000', width: 0.01, points: [{ x: 0.5, y: 0.5 }] }] },
      }],
    };
    const html = renderToString(<ExamIntegrityTeacherScoringTemplate
      queue={mockQueue} selectedSessionId="session-1" dashboard={dashboard} />);
    expect(html).toContain('Submitted picture coloring');
    expect(html).toContain('#ff0000');
    expect(html).not.toContain('Picture coloring tools');
  });

  it('renders queue item, scoring dashboard, and action buttons', () => {
    const html = renderToString(
      <ExamIntegrityTeacherScoringTemplate
        queue={mockQueue}
        selectedSessionId="session-1"
        dashboard={mockDashboard}
      />,
    );

    expect(html).toContain('Biology Midterm Exam');
    expect(html).toContain('student-alex-01');
    expect(html).toContain('Explain photosynthesis.');
    expect(html).toContain('Mark all incorrect');
    expect(html).toContain('Mark correct');
    expect(html).toContain('Save score');
  });

  it('renders empty queue message when no submissions exist', () => {
    const html = renderToString(
      <ExamIntegrityTeacherScoringTemplate queue={[]} />,
    );

    expect(html).toContain('No essay submissions are waiting for teacher grading.');
  });

  it('filters question cards by grading status', () => {
    const dashboard = {
      ...mockDashboard,
      scores: [
        { ...mockDashboard.scores[0], status: 'PENDING_ESSAY' },
        { ...mockDashboard.scores[0], questionId: 'q-2', questionNumber: 2, questionText: 'Describe respiration.', status: 'CORRECT' },
      ],
    };
    render(<ExamIntegrityTeacherScoringTemplate queue={mockQueue} selectedSessionId="session-1" dashboard={dashboard} />);

    fireEvent.click(screen.getByRole('button', { name: 'Pending' }));
    expect(screen.getByText('Explain photosynthesis.')).toBeTruthy();
    expect(screen.queryByText('Describe respiration.')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Graded' }));
    expect(screen.getByText('Describe respiration.')).toBeTruthy();
    expect(screen.queryByText('Explain photosynthesis.')).toBeNull();
  });

  it('shows question and answer images when image data exists', () => {
    const dashboard = {
      ...mockDashboard,
      scores: [{
        ...mockDashboard.scores[0],
        questionImageData: 'data:image/png;base64,cXVlc3Rpb24=',
        studentAnswer: 'My diagram data:image/png;base64,YW5zd2Vy',
        correctAnswer: 'data:image/png;base64,cmVmZXJlbmNl',
      }],
    };
    render(<ExamIntegrityTeacherScoringTemplate queue={mockQueue} selectedSessionId="session-1" dashboard={dashboard} />);

    expect(within(screen.getByRole('button', { name: 'View full image: Question 1 image' })).getByAltText('Question 1 image').getAttribute('src')).toBe('data:image/png;base64,cXVlc3Rpb24=');
    expect(within(screen.getByRole('button', { name: 'View full image: Student answer image' })).getByAltText('Student answer image').getAttribute('src')).toBe('data:image/png;base64,YW5zd2Vy');
    expect(within(screen.getByRole('button', { name: 'View full image: Reference answer image' })).getByAltText('Reference answer image').getAttribute('src')).toBe('data:image/png;base64,cmVmZXJlbmNl');
    expect(screen.getByText('My diagram')).toBeTruthy();
  });

  it('keeps unsaved scores through dashboard refresh and warns before switching submissions', () => {
    const onSelectSession = vi.fn();
    const queue = [...mockQueue, { ...mockQueue[0], sessionId: 'session-2', studentId: 'student-two' }];
    const { rerender } = render(<ExamIntegrityTeacherScoringTemplate
      queue={queue} selectedSessionId="session-1" dashboard={mockDashboard} onSelectSession={onSelectSession} />);
    fireEvent.change(screen.getByLabelText('Awarded points'), { target: { value: '4' } });
    rerender(<ExamIntegrityTeacherScoringTemplate
      queue={queue} selectedSessionId="session-1" dashboard={{ ...mockDashboard }} onSelectSession={onSelectSession} />);
    expect((screen.getByLabelText('Awarded points') as HTMLInputElement).value).toBe('4');

    fireEvent.change(screen.getByLabelText('Submission'), { target: { value: 'session-2' } });
    expect(onSelectSession).not.toHaveBeenCalled();
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Discard changes' }));
    expect(onSelectSession).toHaveBeenCalledWith('session-2');
  });

  it('sets score shortcuts as drafts and saves only when requested', () => {
    const onSaveScore = vi.fn();
    render(<ExamIntegrityTeacherScoringTemplate
      queue={mockQueue} selectedSessionId="session-1" dashboard={mockDashboard} onSaveScore={onSaveScore} />);
    fireEvent.click(screen.getByRole('button', { name: 'Half' }));
    expect((screen.getByLabelText('Awarded points') as HTMLInputElement).value).toBe('2.5');
    expect(onSaveScore).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Save score' }));
    expect(onSaveScore).toHaveBeenCalledWith({ questionId: 'q-1', earnedPoints: 2.5, explanation: undefined });
  });

  it('docks the teacher navigation on narrow screens so scoring stays usable', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      render(<ExamIntegrityTeacherScoringTemplate queue={mockQueue} selectedSessionId="session-1" dashboard={mockDashboard} />);
      expect(screen.getByTestId('teacher-dashboard-sidebar').getAttribute('data-dock-mode')).toBe('docked');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
