import React from 'react';
import { Modal } from '../../atoms/Modal';
import { Button } from '../../atoms/Button';
import { Skeleton } from '../../atoms/Skeleton';
import { ImageViewer } from '../../molecules/ImageViewer';
import { ExamIntegrityQuestionPanel } from '../ExamIntegrityQuestionPanel';
import { ExamIntegrityMatchingPreview } from '../ExamIntegrityMatchingPreview';
import type { MatchingQuestion, QuestionOption, QuestionType } from '../../../types/examIntegrity';
import { cn } from '../../../utils/cn';

export interface QuestionBankPreviewItem {
  id: string;
  questionNumber?: number;
  questionText: string;
  questionStem?: string;
  questionType?: QuestionType | string;
  options?: QuestionOption[];
  questionParts?: any[];
  imageData?: string;
  matching?: MatchingQuestion | null;
  points?: number;
}

const isMatchingLayout = (type?: string): type is 'MATCHING_1' | 'MATCHING_2' | 'MATCHING_3' | 'MATCHING_4' =>
  type === 'MATCHING_1' || type === 'MATCHING_2' || type === 'MATCHING_3' || type === 'MATCHING_4';

export interface ExamIntegrityQuestionBankPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions?: QuestionBankPreviewItem[];
  totalElements?: number;
  isLoading?: boolean;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  selectedAnswers?: Record<string, string>;
  onAnswerChange?: (questionId: string, answer: string) => void;
  className?: string;
}

export const ExamIntegrityQuestionBankPreviewModal: React.FC<
  ExamIntegrityQuestionBankPreviewModalProps
> = ({
  isOpen,
  onClose,
  questions = [],
  totalElements = 0,
  isLoading = false,
  isLoadingMore = false,
  hasMore = false,
  onLoadMore,
  selectedAnswers = {},
  onAnswerChange,
  className,
}) => {
  const handleScroll: React.UIEventHandler<HTMLDivElement> = (event) => {
    if (!hasMore || isLoadingMore) return;
    const target = event.currentTarget;
    const remaining = target.scrollHeight - target.scrollTop - target.clientHeight;
    if (remaining < 180) {
      onLoadMore?.();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Question Preview (Student View)"
      className={cn('!max-w-6xl w-full', className)}
      footer={
        <div className="flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      }
    >
      <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Previewing {questions.length} / {totalElements} questions
      </div>

      <div
        className="max-h-[65vh] overflow-y-auto pr-2"
        onScroll={handleScroll}
        data-testid="preview-scroll-container"
      >
        <div className="space-y-5">
          {isLoading && <Skeleton height={340} />}

          {questions.map((question, idx) => (
            <div key={question.id} className="overflow-x-auto pb-1">
              {isMatchingLayout(question.questionType) ? (
                <div className="space-y-5 rounded-2xl border border-slate-200 border-l-4 border-l-sky-600 bg-white p-4 shadow-sm dark:border-slate-700 dark:border-l-sky-500 dark:bg-slate-900 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                      Question {question.questionNumber || idx + 1}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Matching · {question.points ?? 1} {(question.points ?? 1) === 1 ? 'point' : 'points'}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100">{question.questionText}</p>
                  {question.imageData && <ImageViewer src={question.imageData} alt="Question" className="max-h-40 max-w-full rounded-xl object-contain" />}
                  {question.matching ? (
                    <ExamIntegrityMatchingPreview
                      matching={question.matching}
                      layout={question.questionType}
                      points={question.points ?? 1}
                    />
                  ) : <p role="alert">Matching data is missing.</p>}
                </div>
              ) : <ExamIntegrityQuestionPanel
                questionNumber={question.questionNumber || idx + 1}
                questionText={question.questionText}
                questionStem={question.questionStem}
                questionType={question.questionType as QuestionType}
                options={question.options}
                questionParts={question.questionParts}
                selectedAnswer={selectedAnswers[question.id] ?? ''}
                onAnswerChange={(answer) => onAnswerChange?.(question.id, answer)}
                imageData={question.imageData}
              />}
            </div>
          ))}

          {isLoadingMore && (
            <div className="w-full flex flex-col gap-4" aria-label="Loading preview questions">
              <Skeleton height={340} />
              <Skeleton height={340} />
            </div>
          )}

          {!hasMore && totalElements > 0 && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-2">
              All questions loaded
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
};

