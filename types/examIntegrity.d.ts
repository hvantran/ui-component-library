/**
 * Domain types for Exam Integrity components
 */
export type QuestionType = 'MCQ' | 'ESSAY_SHORT' | 'ESSAY_LONG' | 'MATCHING_1' | 'MATCHING_2' | 'MATCHING_3' | 'MATCHING_4';
export interface MatchingPart {
    id: string;
    text: string;
    imageData?: string | null;
}
export interface MatchingLink {
    leftId: string;
    rightId: string;
}
export interface MatchingQuestion {
    leftParts: MatchingPart[];
    rightParts: MatchingPart[];
    correctLinks: MatchingLink[];
}
export interface QuestionOption {
    key?: string;
    label?: string;
    text: string;
    imageBase64?: string;
}
export interface QuestionPart {
    key: string;
    prompt: string;
}
export interface AnswerPart {
    key: string;
    answer: string;
}
export interface DrawingPoint {
    x: number;
    y: number;
}
export interface DrawingStroke {
    color: string;
    width: number;
    points: DrawingPoint[];
}
export interface PictureDrawing {
    strokes: DrawingStroke[];
}
export interface RubricDTO {
    keywords?: string[];
    expectedSteps?: string[];
    finalAnswer?: string;
    modelAnswer?: string;
    formatChecks?: string[];
}
export interface QuestionSummaryDTO {
    id: string;
    bankItemId?: string;
    questionNumber: number;
    content: string;
    stem?: string;
    type: QuestionType;
    points: number;
    options?: string[];
    questionParts?: QuestionPart[];
    truncated: boolean;
    imageData?: string;
    coloringEnabled?: boolean;
}
export interface DraftQuestionDTO {
    id: string;
    questionNumber: number;
    content: string;
    rawText?: string;
    stem?: string;
    type?: QuestionType;
    points: number;
    options?: string[];
    questionParts?: QuestionPart[];
    correctAnswer?: string;
    rubric?: RubricDTO;
    truncated?: boolean;
    ocrConfidence?: number;
    parserConfidence?: number;
    imageData?: string;
    coloringEnabled?: boolean;
    matching?: MatchingQuestion | null;
    pageNumber?: number;
    parserWarnings?: string[];
    reviewStatus?: 'PENDING' | 'APPROVED' | 'CORRECTED' | 'EXCLUDED';
}
