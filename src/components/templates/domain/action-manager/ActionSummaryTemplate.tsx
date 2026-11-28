import React, { useState } from 'react';
import { Columns2, LayoutGrid, List } from 'lucide-react';
import { GenericActionMetadata, SpeedDialActionMetadata } from '../../../../types/metadata';
import { cn } from '../../../../utils/cn';
import { BreadcrumbItem } from '../../../molecules/Breadcrumbs';
import { ViewModeToggle, ViewModeOption } from '../../../molecules/ViewModeToggle';
import {
  ActionManagerCardGrid,
  ActionManagerCardGridProps,
} from '../../../organisms/ActionManagerCardGrid';
import {
  ActionManagerStatusFilterBar,
  ActionManagerStatusFilterBarProps,
} from '../../../organisms/ActionManagerStatusFilterBar';
import {
  ActionManagerWorkspace,
  ActionManagerWorkspaceProps,
} from '../../../organisms/ActionManagerWorkspace';
import { DataTable, DataTableProps } from '../../../organisms/DataTable';
import { BoardView, BoardViewProps } from '../../../organisms/BoardView';
import { FloatingActions } from '../../../organisms/FloatingActions';
import { PageHeader } from '../../../organisms/PageHeader';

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

const legacyBoardModes: ViewModeOption<ActionSummaryViewMode>[] = [
  { value: 'board', label: 'Board', icon: React.createElement(LayoutGrid, { size: 16 }) },
  { value: 'list', label: 'List', icon: React.createElement(List, { size: 16 }) },
];

export const ActionSummaryTemplate = <T extends Record<string, any> = any>({
  pageTitle = 'Action Summary',
  pageSubtitle,
  breadcrumbs,
  headerActions,
  tableProps,
  boardProps,
  workspaceProps,
  gridProps,
  statusFilterBarProps,
  viewMode: controlledViewMode,
  defaultViewMode = 'board',
  onViewModeChange,
  floatingActions,
  className,
}: ActionSummaryTemplateProps<T>) => {
  const [internalViewMode, setInternalViewMode] = useState<ActionSummaryViewMode>(defaultViewMode);
  const viewMode = controlledViewMode ?? internalViewMode;

  const handleToggle = (mode: ActionSummaryViewMode) => {
    if (controlledViewMode === undefined) {
      setInternalViewMode(mode);
    }
    onViewModeChange?.(mode);
  };

  const hasModernViews = Boolean(workspaceProps || gridProps);
  const availableModes: ViewModeOption<ActionSummaryViewMode>[] = hasModernViews
    ? [
        ...(workspaceProps
          ? [{ value: 'workspace' as const, label: 'Workspace', icon: React.createElement(Columns2, { size: 16 }) }]
          : []),
        ...(gridProps
          ? [{ value: 'grid' as const, label: 'Cards', icon: React.createElement(LayoutGrid, { size: 16 }) }]
          : []),
        { value: 'list', label: 'List', icon: React.createElement(List, { size: 16 }) },
      ]
    : legacyBoardModes;

  return (
    <div
      role="main"
      className={cn('w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans', className)}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <PageHeader
          title={pageTitle}
          subtitle={pageSubtitle}
          breadcrumbs={breadcrumbs}
          actions={headerActions}
          className="mb-0 pb-0 border-b-0"
        />
        {(boardProps || hasModernViews) && (
          <div className="shrink-0 self-start sm:self-center">
            <ViewModeToggle mode={viewMode} modes={availableModes} onChange={handleToggle} />
          </div>
        )}
      </div>

      {statusFilterBarProps && (
        <div className="mb-5">
          <ActionManagerStatusFilterBar {...statusFilterBarProps} />
        </div>
      )}

      <div className="w-full">
        {viewMode === 'workspace' && workspaceProps ? (
          <ActionManagerWorkspace {...workspaceProps} />
        ) : viewMode === 'grid' && gridProps ? (
          <ActionManagerCardGrid {...gridProps} />
        ) : viewMode === 'board' && boardProps ? (
          <BoardView {...boardProps} />
        ) : (
          <DataTable {...tableProps} />
        )}
      </div>

      {floatingActions && floatingActions.length > 0 && (
        <FloatingActions actions={floatingActions} />
      )}
    </div>
  );
};

ActionSummaryTemplate.displayName = 'ActionSummaryTemplate';
export default ActionSummaryTemplate;
