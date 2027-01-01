import React from 'react';
import type { AnswerPart, PictureDrawing, QuestionOption, QuestionPart, QuestionType } from '../../../types/examIntegrity';
import { Skeleton } from '../../atoms/Skeleton';
import { ExamIntegrityStudentQuestionPanelHeader } from '../ExamIntegrityStudentQuestionPanelHeader';
import { ExamIntegrityQuestionPanelContent } from './ExamIntegrityQuestionPanelContent';

export interface ExamIntegrityQuestionPanelProps {
  questionNumber: number;
  subject?: string;
  gradeLevel?: string;
  questionText: string;
  questionStem?: string;
  questionType: QuestionType;
  options?: QuestionOption[];
  questionParts?: QuestionPart[];
  selectedAnswer?: string;
  selectedAnswerParts?: AnswerPart[];
  isFlagged?: boolean;
  disabled?: boolean;
  onAnswerChange: (value: string) => void;
  onAnswerPartsChange?: (parts: AnswerPart[]) => void;
  onFlag?: () => void;
  imageData?: string;
  coloringEnabled?: boolean;
  pictureDrawing?: PictureDrawing;
  onPictureDrawingChange?: (drawing: PictureDrawing) => void;
  isLoading?: boolean;
}

const extractGradeNumber = (gradeLevel?: string): number | null => {
  if (!gradeLevel) {
    return null;
  }

  const match = gradeLevel.match(/(?:grade|lop|lớp)\s*(\d+)/iu);
  if (!match) {
    return null;
  }

  const parsed = Number(match[1]);
  return Number.isFinite(parsed) ? parsed : null;
};

const resolveTone = (gradeLevel?: string): 'elementary' | 'middle' | 'high' => {
  const grade = extractGradeNumber(gradeLevel);
  if (grade !== null && grade <= 5) {
    return 'elementary';
  }
  if (grade !== null && grade <= 9) {
    return 'middle';
  }
  return 'high';
};

/**
 * Organism — ExamIntegrityQuestionPanel
 *
 * Exam question paper presentation organism with grade tone styling,
 * question panel header, and interactive question content (MCQ/Essay/Math).
 */
export const ExamIntegrityQuestionPanel: React.FC<ExamIntegrityQuestionPanelProps> = ({
  questionNumber,
  subject,
  gradeLevel,
  questionText,
  questionStem,
  questionType,
  options,
  questionParts,
  selectedAnswer,
  selectedAnswerParts,
  isFlagged = false,
  disabled = false,
  onAnswerChange,
  onAnswerPartsChange,
  onFlag,
  imageData,
  coloringEnabled,
  pictureDrawing,
  onPictureDrawingChange,
  isLoading = false,
}) => {
  const tone = resolveTone(gradeLevel);
  const panelToneClasses = {
    elementary: {
      card: 'border-cyan-200 border-l-cyan-500 shadow-[0_18px_40px_-28px_rgba(6,182,212,0.5)]',
      divider: 'border-cyan-100',
    },
    middle: {
      card: 'border-emerald-200 border-l-emerald-600 shadow-[0_18px_40px_-28px_rgba(16,185,129,0.5)]',
      divider: 'border-emerald-100',
    },
    high: {
      card: 'border-slate-200 border-l-sky-600 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.55)]',
      divider: 'border-slate-200',
    },
  }[tone];

  if (isLoading) {
    return (
      <div
        className={`bg-white w-full border border-l-4 rounded-2xl p-4 sm:p-6 md:p-8 ${panelToneClasses.card}`}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <Skeleton width={40} height={40} variant="rounded" />
            <div className="flex-1">
              <Skeleton width={140} height={14} className="mb-2" />
              <Skeleton width={180} height={12} />
            </div>
          </div>
          <Skeleton width={96} height={36} variant="rounded" />
        </div>

        <div className={`border-b mb-5 ${panelToneClasses.divider}`} />

        <Skeleton width="96%" height={18} className="mb-2" />
        <Skeleton width="88%" height={18} className="mb-2" />
        <Skeleton width="62%" height={18} className="mb-6" />

        <Skeleton width="100%" height={52} className="mb-3" />
        <Skeleton width="100%" height={52} className="mb-3" />
        <Skeleton width="100%" height={52} className="mb-3" />
        <Skeleton width="100%" height={52} />
      </div>
    );
  }

  return (
    <div
      className={`bg-white w-full border border-l-4 rounded-2xl p-4 sm:p-6 md:p-8 ${panelToneClasses.card}`}
    >
      <ExamIntegrityStudentQuestionPanelHeader
        questionNumber={questionNumber}
        subject={subject}
        gradeLevel={gradeLevel}
        tone={tone}
        isFlagged={isFlagged}
        onFlag={onFlag}
      />

      <div className={`border-b mb-5 ${panelToneClasses.divider}`} />

      <ExamIntegrityQuestionPanelContent
        questionNumber={questionNumber}
        questionText={questionText}
        questionStem={questionStem}
        questionType={questionType}
        options={options}
        questionParts={questionParts}
        selectedAnswer={selectedAnswer}
        selectedAnswerParts={selectedAnswerParts}
        disabled={disabled}
        onAnswerChange={onAnswerChange}
        onAnswerPartsChange={onAnswerPartsChange}
        imageData={imageData}
        coloringEnabled={coloringEnabled}
        pictureDrawing={pictureDrawing}
        onPictureDrawingChange={onPictureDrawingChange}
        gradeLevel={gradeLevel}
        subject={subject}
      />
    </div>
  );
};

export default ExamIntegrityQuestionPanel;
