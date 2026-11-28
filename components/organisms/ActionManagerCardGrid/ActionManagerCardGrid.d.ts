import { default as React } from '../../../../node_modules/react';
import { ActionManagerActionItem, ActionManagerLifecycleCallbacks } from '../ActionManagerCard';
export interface ActionManagerCardGridProps {
    actions: ActionManagerActionItem[];
    loading?: boolean;
    onActionClick?: (action: ActionManagerActionItem) => void;
    callbacks?: ActionManagerLifecycleCallbacks;
    showSearch?: boolean;
    searchText?: string;
    onSearchChange?: (value: string) => void;
    emptyTitle?: string;
    emptyDescription?: string;
    totalCount?: number;
    pageIndex?: number;
    pageSize?: number;
    onPageChange?: (pageIndex: number) => void;
    className?: string;
}
export declare const ActionManagerCardGrid: React.FC<ActionManagerCardGridProps>;
export default ActionManagerCardGrid;
