import { default as React } from '../../../../node_modules/react';
import { MatchingQuestion } from '../../../types/examIntegrity';
export interface ExamIntegrityMatchingEditorProps {
    value?: MatchingQuestion | null;
    onChange: (value: MatchingQuestion) => void;
}
export declare const validateMatchingQuestion: (matching?: MatchingQuestion | null) => string | null;
export declare const ExamIntegrityMatchingEditor: React.FC<ExamIntegrityMatchingEditorProps>;
