import { default as React } from '../../../../node_modules/react';
export interface ActionManagerNotifierConfigPayload {
    notifier: string;
    topic: string;
    description?: string;
    rules: Record<string, number>;
    actions: Array<{
        type: string;
        params: {
            provider: string;
            webhookURL: string;
            message: string;
        };
    }>;
    enabled: boolean;
    throttlePeriodMinutes?: number;
    throttlePermitsPerPeriod?: number;
}
export interface ActionManagerCreateNotifierModalProps {
    isOpen: boolean;
    jobName: string;
    topic: string;
    defaultWebhookUrl?: string;
    onClose: () => void;
    onSubmit: (payload: ActionManagerNotifierConfigPayload) => Promise<void> | void;
}
export declare const ActionManagerCreateNotifierModal: React.FC<ActionManagerCreateNotifierModalProps>;
export default ActionManagerCreateNotifierModal;
