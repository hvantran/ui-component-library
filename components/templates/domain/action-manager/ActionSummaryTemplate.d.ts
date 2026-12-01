import { default as React } from '../../../../../node_modules/react';
import { GenericActionMetadata, SpeedDialActionMetadata } from '../../../../types/metadata';
import { BreadcrumbItem } from '../../../molecules/Breadcrumbs';
import { ActionManagerCardGridProps } from '../../../organisms/ActionManagerCardGrid';
import { ActionManagerStatusFilterBarProps } from '../../../organisms/ActionManagerStatusFilterBar';
import { ActionManagerWorkspaceProps } from '../../../organisms/ActionManagerWorkspace';
import { DataTableProps } from '../../../molecules/DataTable';
import { BoardViewProps } from '../../../molecules/BoardView';
export type ActionSummaryViewMode = 'workspace' | 'grid' | 'board' | 'list';
export interface ActionSummaryTemplateProps<T = any> {
    pageTitle?: string;
    pageSubtitle?: string;
    breadcrumbs?: BreadcrumbItem[];
    headerActions?: GenericActionMetadata[];
    tableProps: DataTableProps<T>;
    boardProps?: BoardViewProps;
    workspaceProps?: ActionManagerWorkspaceProps;
    gridProps?: ActionManagerCardGridProps;
    statusFilterBarProps?: ActionManagerStatusFilterBarProps;
    viewMode?: ActionSummaryViewMode;
    defaultViewMode?: ActionSummaryViewMode;
    onViewModeChange?: (mode: ActionSummaryViewMode) => void;
    floatingActions?: SpeedDialActionMetadata[];
    className?: string;
}
export declare const ActionSummaryTemplate: {
    <T extends Record<string, any> = any>({ pageTitle, pageSubtitle, breadcrumbs, headerActions, tableProps, boardProps, workspaceProps, gridProps, statusFilterBarProps, viewMode: controlledViewMode, defaultViewMode, onViewModeChange, floatingActions, className, }: ActionSummaryTemplateProps<T>): React.JSX.Element;
    displayName: string;
};
export default ActionSummaryTemplate;
