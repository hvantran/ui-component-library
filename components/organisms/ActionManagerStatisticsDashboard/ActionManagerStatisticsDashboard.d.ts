import { default as React } from '../../../../node_modules/react';
export interface StatisticsFailingJob {
    jobId: string;
    jobName: string;
    actionId: string;
    actionName: string;
    failureNotes?: string;
    elapsedTimeMs: number;
    updatedAt: number;
}
export interface StatisticsFailingAction {
    actionId: string;
    actionName: string;
    failedJobsCount: number;
    totalJobsCount: number;
}
export interface ActionManagerStatisticsSummary {
    totalActions: number;
    totalJobs: number;
    successJobs: number;
    failedJobs: number;
    pendingJobs: number;
    processingJobs: number;
    averageElapsedTimeMs: number;
    averageElapsedTime: string;
    recentFailingJobs: StatisticsFailingJob[];
    topFailingActions: StatisticsFailingAction[];
    timestamp?: string;
}
export interface ActionManagerStatisticsDashboardProps {
    summary: ActionManagerStatisticsSummary | null;
    loading?: boolean;
    error?: string | null;
    onRefresh?: () => void;
    onNavigateToJob?: (actionId: string, jobId: string) => void;
    onNavigateToAction?: (actionId: string) => void;
    onNavigateToFailingJobs?: () => void;
    actionsHref?: string;
    className?: string;
}
export declare const ActionManagerStatisticsDashboard: React.FC<ActionManagerStatisticsDashboardProps>;
export default ActionManagerStatisticsDashboard;
