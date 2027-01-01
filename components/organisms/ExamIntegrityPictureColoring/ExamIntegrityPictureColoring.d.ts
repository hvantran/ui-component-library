import { default as React } from '../../../../node_modules/react';
import { PictureDrawing } from '../../../types/examIntegrity';
export interface ExamIntegrityPictureColoringProps {
    imageData: string;
    drawing: PictureDrawing;
    onChange?: (drawing: PictureDrawing) => void;
    disabled?: boolean;
    readOnly?: boolean;
}
export declare const ExamIntegrityPictureColoring: React.FC<ExamIntegrityPictureColoringProps>;
