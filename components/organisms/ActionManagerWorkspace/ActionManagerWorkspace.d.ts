import { default as React } from '../../../../node_modules/react';
import { ActionManagerActionItem, ActionManagerLifecycleCallbacks, ActionManagerRecentJob } from '../ActionManagerCard';
export interface ActionManagerWorkspaceProps {
    actions: ActionManagerActionItem[];
    selectedHash?: string;
    onSelectAction: (action: ActionManagerActionItem) => void;
    onOpenDetail?: (action: ActionManagerActionItem) => void;
    callbacks?: ActionManagerLifecycleCallbacks;
    recentJobs?: ActionManagerRecentJob[];
    recentJobsLoading?: boolean;
    onJobClick?: (job: ActionManagerRecentJob, action: ActionManagerActionItem) => void;
    loading?: boolean;
    showSearch?: boolean;
    searchText?: string;
    onSearchChange?: (value: string) => void;
    className?: string;
}
export declare const ActionManagerWorkspace: React.FC<ActionManagerWorkspaceProps>;
export default ActionManagerWorkspace;
