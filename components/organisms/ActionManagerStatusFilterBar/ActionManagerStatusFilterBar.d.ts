import { default as React } from '../../../../node_modules/react';
import { ActionManagerStatus } from '../ActionManagerCard';
export type ActionStatusFilterValue = 'ALL' | ActionManagerStatus;
export interface ActionManagerStatusFilterBarProps {
    activeStatus: ActionStatusFilterValue;
    onStatusChange: (status: ActionStatusFilterValue) => void;
    counts?: Partial<Record<ActionStatusFilterValue, number>>;
    className?: string;
}
export declare const ActionManagerStatusFilterBar: React.FC<ActionManagerStatusFilterBarProps>;
export default ActionManagerStatusFilterBar;
