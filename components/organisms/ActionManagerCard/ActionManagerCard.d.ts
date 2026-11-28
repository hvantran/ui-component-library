import { default as React } from '../../../../node_modules/react';
export type ActionManagerStatus = 'INITIAL' | 'ACTIVE' | 'PAUSED' | 'ARCHIVED' | 'DELETED';
export interface ActionManagerActionItem {
    hash: string;
    name: string;
    status: ActionManagerStatus | string;
    numberOfJobs: number;
    numberOfSuccessJobs: number;
    numberOfFailureJobs: number;
    numberOfPendingJobs: number;
    numberOfScheduleJobs: number;
    createdAt?: number;
    isFavorite?: boolean;
    description?: string;
}
export interface ActionManagerRecentJob {
    hash: string;
    name: string;
    status: string;
    executionStatus?: string;
    startedAt?: number;
    elapsedTime?: number;
    updatedAt?: number;
}
export interface ActionManagerLifecycleCallbacks {
    onToggleFavorite?: (action: ActionManagerActionItem) => void;
    onPause?: (action: ActionManagerActionItem) => void;
    onRestore?: (action: ActionManagerActionItem) => void;
    onArchive?: (action: ActionManagerActionItem) => void;
    onExport?: (action: ActionManagerActionItem) => void;
    onDelete?: (action: ActionManagerActionItem) => void;
}
export declare const ACTION_STATUS_META: Record<ActionManagerStatus, {
    label: string;
    icon: React.ComponentType<{
        className?: string;
    }>;
    badgeClass: string;
    iconClass: string;
}>;
export declare function getActionHealth(action: ActionManagerActionItem): 'Healthy' | 'Warning' | 'Critical';
export declare function getActionSuccessRate(action: ActionManagerActionItem): number;
export declare function formatActionTimestamp(timestamp?: number): string;
export interface ActionLifecycleButtonsProps {
    action: ActionManagerActionItem;
    callbacks?: ActionManagerLifecycleCallbacks;
    compact?: boolean;
}
export declare const ActionLifecycleButtons: React.FC<ActionLifecycleButtonsProps>;
export interface ActionManagerCardProps {
    action: ActionManagerActionItem;
    onClick?: (action: ActionManagerActionItem) => void;
    callbacks?: ActionManagerLifecycleCallbacks;
    selected?: boolean;
    className?: string;
}
export declare const ActionManagerCard: React.FC<ActionManagerCardProps>;
export default ActionManagerCard;
