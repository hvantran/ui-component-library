import { default as React } from '../../../../node_modules/react';
export interface ActionManagerJobConsumerStatusProps {
    jobName: string;
    jobStatus: string;
    hasActiveConsumer?: boolean;
    onViewConfig?: () => void;
    onCreateConfig?: () => void;
    showLabel?: boolean;
    className?: string;
}
export declare const ActionManagerJobConsumerStatus: React.FC<ActionManagerJobConsumerStatusProps>;
export default ActionManagerJobConsumerStatus;
