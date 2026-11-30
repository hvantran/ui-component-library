import { default as React } from '../../../../node_modules/react';
export interface ActionManagerDryRunResult {
    jobName?: string;
    status: 'SUCCESS' | 'FAILURE';
    result?: unknown;
    elapsedTimeMs: number;
    errorMessage?: string;
    stackTrace?: string;
}
export interface ActionManagerDryRunResultModalProps {
    isOpen: boolean;
    onClose: () => void;
    loading: boolean;
    result: ActionManagerDryRunResult | null;
    requestError?: string | null;
}
export declare const ActionManagerDryRunResultModal: React.FC<ActionManagerDryRunResultModalProps>;
export default ActionManagerDryRunResultModal;
