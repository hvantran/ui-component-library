import { default as React } from '../../../../node_modules/react';
import { MatchingLink, MatchingQuestion } from '../../../types/examIntegrity';
export interface ExamIntegrityMatchingPreviewProps {
    matching: MatchingQuestion;
    layout: 'MATCHING_1' | 'MATCHING_2' | 'MATCHING_3' | 'MATCHING_4';
    points: number;
}
export declare const connectMatchingPart: (links: MatchingLink[], leftId: string, rightId: string) => MatchingLink[];
export declare const scoreMatching: (matching: MatchingQuestion, links: MatchingLink[], points: number) => number;
export declare const ExamIntegrityMatchingPreview: React.FC<ExamIntegrityMatchingPreviewProps>;
