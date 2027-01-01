import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../../atoms/Button';
import { ConfirmationDialog } from '../../molecules/ConfirmationDialog';
import { ImageViewer } from '../../molecules/ImageViewer';
import { ExamIntegrityPictureColoring } from '../../organisms/ExamIntegrityPictureColoring';
import type { PictureDrawing } from '../../../types/examIntegrity';
import {
  ExamIntegrityTeacherDashboardTemplate,
  type ExamIntegrityDashboardSection,
  type ExamIntegrityNavDockMode,
} from '../ExamIntegrityTeacherDashboardTemplate';

export interface ExamIntegrityScoringQueueItem {
  sessionId: string;
  examTitle: string;
  studentId: string;
  pendingEssayCount: number;
  totalEarned: number;
  totalMax: number;
  submittedAt?: string;
}

export interface ExamIntegrityEssayScoreItem {
  questionId: string;
  questionNumber?: number;
  questionText?: string;
  maxPoints: number;
  earnedPoints?: number;
  studentAnswer?: string;
  questionImageData?: string | null;
  pictureDrawing?: PictureDrawing | null;
  correctAnswer?: string;
  status: string;
  explanation?: string;
  questionType?: string;
}

export interface ExamIntegrityScoringDashboard {
  sessionId?: string;
  examTitle?: string;
  finalScore10: number;
  scores: ExamIntegrityEssayScoreItem[];
}

export interface ExamIntegrityTeacherScoringTemplateProps {
  userName?: string;
  userRole?: string;
  onNavigate?: (section: ExamIntegrityDashboardSection) => void;
  onCreateExam?: () => void;
  onSettings?: () => void;
  onLogout?: () => void;
  dockMode?: ExamIntegrityNavDockMode;
  onDockModeChange?: (mode: ExamIntegrityNavDockMode) => void;
  className?: string;
  pageTitle?: string;
  pageSubtitle?: string;
  queue?: ExamIntegrityScoringQueueItem[];
  selectedSessionId?: string;
  onSelectSession?: (sessionId: string) => void;
  dashboard?: ExamIntegrityScoringDashboard | null;
  isLoadingQueue?: boolean;
  isLoadingSubmission?: boolean;
  isSavingScore?: boolean;
  onSaveScore?: (params: { questionId: string; earnedPoints: number; explanation?: string }) => void;
  onMarkCorrect?: (params: { questionId: string; maxPoints: number; explanation?: string }) => void;
  onMarkAllIncorrect?: (sessionId: string) => void;
}

type Draft = { earnedPoints: string; explanation: string };
type QuestionFilter = 'All questions' | 'Pending' | 'Graded';

const scoreDraft = (score: ExamIntegrityEssayScoreItem): Draft => ({
  earnedPoints: String(score.earnedPoints ?? 0),
  explanation: score.explanation ?? '',
});
const sameDraft = (a: Draft, b: Draft) =>
  Number(a.earnedPoints) === Number(b.earnedPoints) &&
  a.earnedPoints.trim() !== '' && a.explanation.trim() === b.explanation.trim();
const isPending = (score: ExamIntegrityEssayScoreItem) =>
  ['PENDING_ESSAY', 'SELF_GRADE_REQUIRED', 'PENDING_REVIEW'].includes(score.status);

function answerParts(answer?: string) {
  const index = answer?.indexOf('data:image/') ?? -1;
  return index < 0
    ? { text: answer?.trim() ?? '', image: undefined }
    : { text: answer!.slice(0, index).trim(), image: answer!.slice(index).trim() };
}

export const ExamIntegrityTeacherScoringTemplate: React.FC<ExamIntegrityTeacherScoringTemplateProps> = ({
  userName = 'Teacher',
  userRole = 'Teacher',
  onNavigate,
  onCreateExam,
  onSettings,
  onLogout,
  dockMode = 'pinned',
  onDockModeChange,
  className,
  pageTitle = 'Essay Scoring',
  pageSubtitle = 'Auto-grade MCQ on submission, then review and score essay questions manually.',
  queue = [],
  selectedSessionId = '',
  onSelectSession,
  dashboard,
  isLoadingQueue = false,
  isLoadingSubmission = false,
  isSavingScore = false,
  onSaveScore,
  onMarkCorrect,
  onMarkAllIncorrect,
}) => {
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [filter, setFilter] = useState<QuestionFilter>('All questions');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [isConfirmMarkAllOpen, setIsConfirmMarkAllOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);
  const [isNarrowScreen, setIsNarrowScreen] = useState(false);
  const previous = useRef<{ sessionId: string; scores: Record<string, Draft> }>({ sessionId: '', scores: {} });

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsNarrowScreen(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!dashboard || (dashboard.sessionId && dashboard.sessionId !== selectedSessionId)) return;
    const next = Object.fromEntries(dashboard.scores.map((score) => [score.questionId, scoreDraft(score)]));
    const prior = previous.current;
    setDrafts((current) => Object.fromEntries(Object.entries(next).map(([id, value]) => {
      const currentDraft = current[id];
      const oldValue = prior.scores[id];
      const keepDraft = prior.sessionId === selectedSessionId && currentDraft && oldValue &&
        !sameDraft(currentDraft, oldValue) && !sameDraft(currentDraft, value);
      return [id, keepDraft ? currentDraft : value];
    })));
    previous.current = { sessionId: selectedSessionId, scores: next };
  }, [dashboard, selectedSessionId]);

  const essayScores = dashboard?.scores.filter((score) => score.questionType !== 'MCQ') ?? [];
  const dirty = essayScores.some((score) => drafts[score.questionId] && !sameDraft(drafts[score.questionId], scoreDraft(score)));

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const requestNavigation = (action: () => void) => {
    if (isSavingScore) return;
    if (dirty) setPendingNavigation(() => action);
    else action();
  };
  const selectedSummary = queue.find((item) => item.sessionId === selectedSessionId);
  const selectedIndex = queue.findIndex((item) => item.sessionId === selectedSessionId);
  const visibleScores = essayScores.filter((score) => {
    const matchesStatus = filter === 'All questions' || (filter === 'Pending' ? isPending(score) : !isPending(score));
    const query = search.trim().toLowerCase();
    return matchesStatus && (!query || `${score.questionNumber ?? ''} ${score.questionText ?? ''}`.toLowerCase().includes(query));
  });

  return (
    <ExamIntegrityTeacherDashboardTemplate
      activeSection="scoring"
      userName={userName}
      userRole={userRole}
      onNavigate={onNavigate && ((section) => requestNavigation(() => onNavigate(section)))}
      onCreateExam={onCreateExam && (() => requestNavigation(onCreateExam))}
      onSettings={onSettings && (() => requestNavigation(onSettings))}
      onLogout={onLogout && (() => requestNavigation(onLogout))}
      dockMode={isNarrowScreen ? 'docked' : dockMode}
      onDockModeChange={onDockModeChange}
      className={className}
    >
      <div className="space-y-5">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{pageTitle}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{pageSubtitle}</p>
        </div>
        {isLoadingQueue ? (
          <p role="status">Loading grading queue…</p>
        ) : queue.length === 0 && !selectedSessionId ? (
          <p className="rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            No essay submissions are waiting for teacher grading.
          </p>
        ) : (
          <>
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex flex-wrap items-end gap-3">
                <label className="min-w-0 flex-1 text-sm font-medium">
                  Submission
                  <select
                    aria-label="Submission"
                    value={selectedSessionId}
                    disabled={isSavingScore}
                    onChange={(event) => {
                      const sessionId = event.target.value;
                      requestNavigation(() => onSelectSession?.(sessionId));
                    }}
                    className="mt-2 block w-full rounded-xl border border-gray-300 bg-white p-2 dark:border-gray-700 dark:bg-gray-800"
                  >
                    {selectedSessionId && !selectedSummary && (
                      <option value={selectedSessionId}>{dashboard?.examTitle ?? 'Selected submission'}</option>
                    )}
                    {queue.map((item) => (
                      <option key={item.sessionId} value={item.sessionId}>
                        {item.examTitle} — {item.studentId} ({item.pendingEssayCount} pending)
                      </option>
                    ))}
                  </select>
                </label>
                <Button variant="secondary" size="sm" disabled={selectedIndex <= 0 || isSavingScore}
                  onClick={() => requestNavigation(() => onSelectSession?.(queue[selectedIndex - 1].sessionId))}>
                  Previous student
                </Button>
                <Button variant="secondary" size="sm" disabled={selectedIndex < 0 || selectedIndex >= queue.length - 1 || isSavingScore}
                  onClick={() => requestNavigation(() => onSelectSession?.(queue[selectedIndex + 1].sessionId))}>
                  Next student
                </Button>
              </div>
              {dashboard && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Current score: <strong>{dashboard.finalScore10.toFixed(1)}/10</strong>
                    {' · '}{essayScores.filter(isPending).length} questions pending
                  </p>
                  <Button variant="secondary" size="sm" disabled={isSavingScore}
                    onClick={() => setIsConfirmMarkAllOpen(true)}>
                    Mark all incorrect
                  </Button>
                </div>
              )}
            </div>
            {isLoadingSubmission ? <p role="status">Loading selected submission…</p> : !dashboard ? (
              <p>Select a submitted exam to score its essay questions.</p>
            ) : (
              <>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div aria-label="Question status filter" className="flex flex-wrap gap-2">
                    {(['All questions', 'Pending', 'Graded'] as QuestionFilter[]).map((value) => (
                      <button key={value} type="button" aria-pressed={filter === value}
                        onClick={() => setFilter(value)}
                        className={`rounded-lg px-3 py-2 text-sm font-medium ${filter === value ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100'}`}>
                        {value}
                      </button>
                    ))}
                  </div>
                  <label className="text-sm font-medium">
                    Search questions
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
                      className="ml-2 rounded-lg border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-800" />
                  </label>
                </div>
                {visibleScores.length === 0 && <p>No questions match this filter.</p>}
                {visibleScores.map((score, index) => {
                  const draft = drafts[score.questionId] ?? scoreDraft(score);
                  const student = answerParts(score.studentAnswer);
                  const reference = answerParts(score.correctAnswer);
                  const points = Number(draft.earnedPoints);
                  const invalid = draft.earnedPoints.trim() === '' || !Number.isFinite(points) || points < 0 || points > score.maxPoints;
                  const isExpanded = expanded[score.questionId] ?? index === 0;
                  const changeDraft = (change: Partial<Draft>) => setDrafts((current) => ({
                    ...current, [score.questionId]: { ...draft, ...change },
                  }));
                  return (
                    <section key={score.questionId} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-semibold">Question {score.questionNumber}</h2>
                          <p className="mt-1 whitespace-pre-wrap">{score.questionText || 'Essay question'}</p>
                          <p className="mt-1 text-sm text-gray-500">{(score.status || '').replace(/_/g, ' ')} · {score.earnedPoints ?? 0}/{score.maxPoints} pts</p>
                        </div>
                        <button type="button" aria-expanded={isExpanded}
                          onClick={() => setExpanded((current) => ({ ...current, [score.questionId]: !isExpanded }))}
                          className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700">
                          {isExpanded ? 'Collapse question' : 'Expand question'}
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]">
                          <div className="space-y-4">
                            {score.questionImageData && (
                              <ImageViewer src={score.questionImageData} alt={`Question ${score.questionNumber} image`} className="max-h-80 max-w-full object-contain" />
                            )}
                            <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                              <h3 className="font-semibold">Student answer</h3>
                              <p className="mt-2 whitespace-pre-wrap">{student.text || (student.image || score.pictureDrawing?.strokes.length ? '' : '(No answer)')}</p>
                              {student.image && <ImageViewer src={student.image} alt="Student answer image" className="max-h-80 max-w-full object-contain" />}
                              {score.questionImageData && Boolean(score.pictureDrawing?.strokes.length) && (
                                <ExamIntegrityPictureColoring imageData={score.questionImageData} drawing={score.pictureDrawing!} readOnly />
                              )}
                            </div>
                            <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/30">
                              <h3 className="font-semibold">Reference answer</h3>
                              <p className="mt-2 whitespace-pre-wrap">{reference.text || (reference.image ? '' : 'No reference answer configured.')}</p>
                              {reference.image && <ImageViewer src={reference.image} alt="Reference answer image" className="max-h-80 max-w-full object-contain" />}
                            </div>
                          </div>
                          <div className="space-y-4 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
                            <h3 className="font-semibold">Scoring</h3>
                            <label className="block text-sm font-medium">
                              Awarded points
                              <input aria-label="Awarded points" type="number" min={0} max={score.maxPoints} step={0.1}
                                value={draft.earnedPoints} onChange={(event) => changeDraft({ earnedPoints: event.target.value })}
                                className="mt-2 block w-full rounded-lg border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-800" />
                            </label>
                            <p className="text-sm text-gray-500">Maximum {score.maxPoints} points</p>
                            <div className="flex flex-wrap gap-2">
                              {[['Zero', 0], ['Half', score.maxPoints / 2], ['Full', score.maxPoints]].map(([label, value]) => (
                                <button key={label} type="button" onClick={() => changeDraft({ earnedPoints: String(value) })}
                                  className="rounded-lg border border-gray-300 px-3 py-1 text-sm dark:border-gray-700">{label}</button>
                              ))}
                            </div>
                            <label className="block text-sm font-medium">
                              Teacher feedback
                              <textarea rows={4} value={draft.explanation} onChange={(event) => changeDraft({ explanation: event.target.value })}
                                placeholder="Optional guidance shown to the student"
                                className="mt-2 block w-full rounded-lg border border-gray-300 p-2 dark:border-gray-700 dark:bg-gray-800" />
                            </label>
                            {!sameDraft(draft, scoreDraft(score)) && <p className="text-sm text-amber-700 dark:text-amber-300">Unsaved changes</p>}
                            {invalid && <p role="alert" className="text-sm text-red-700">Enter a score between 0 and {score.maxPoints}.</p>}
                            <div className="flex flex-wrap gap-2">
                              <Button variant="secondary" size="sm" disabled={isSavingScore} onClick={() => {
                                changeDraft({ earnedPoints: String(score.maxPoints) });
                                onMarkCorrect?.({ questionId: score.questionId, maxPoints: score.maxPoints, explanation: draft.explanation.trim() || undefined });
                              }}>Mark correct</Button>
                              <Button variant="primary" size="sm" disabled={invalid || isSavingScore} onClick={() =>
                                onSaveScore?.({ questionId: score.questionId, earnedPoints: points, explanation: draft.explanation.trim() || undefined })
                              }>{isSavingScore ? 'Saving…' : 'Save score'}</Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })}
              </>
            )}
          </>
        )}
      </div>
      <ConfirmationDialog open={isConfirmMarkAllOpen} title="Mark All Answers Incorrect"
        content="Are you sure you want to mark all student answers for this exam as incorrect (0 points)? This action will update the student's total score and discard unsaved edits."
        positiveText="Mark All Incorrect" negativeText="Cancel" positiveVariant="danger"
        onConfirm={() => {
          setIsConfirmMarkAllOpen(false);
          setDrafts({});
          onMarkAllIncorrect?.(selectedSessionId);
        }}
        onCancel={() => setIsConfirmMarkAllOpen(false)} onClose={() => setIsConfirmMarkAllOpen(false)} />
      <ConfirmationDialog open={Boolean(pendingNavigation)} title="Discard unsaved changes?"
        content="Your unsaved scores and feedback will be lost."
        positiveText="Discard changes" negativeText="Keep editing" positiveVariant="danger"
        onConfirm={() => {
          setDrafts({});
          pendingNavigation?.();
          setPendingNavigation(null);
        }}
        onCancel={() => setPendingNavigation(null)} onClose={() => setPendingNavigation(null)} />
    </ExamIntegrityTeacherDashboardTemplate>
  );
};

ExamIntegrityTeacherScoringTemplate.displayName = 'ExamIntegrityTeacherScoringTemplate';
export default ExamIntegrityTeacherScoringTemplate;
