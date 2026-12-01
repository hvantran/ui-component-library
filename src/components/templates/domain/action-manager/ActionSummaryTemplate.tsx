import React, { useState } from 'react';
import { Columns2, LayoutGrid, List } from 'lucide-react';
import { GenericActionMetadata, SpeedDialActionMetadata } from '../../../../types/metadata';
import { cn } from '../../../../utils/cn';
import { Breadcrumbs, BreadcrumbItem } from '../../../molecules/Breadcrumbs';
import { Button } from '../../../atoms/Button';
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
import { DataTable, DataTableProps } from '../../../molecules/DataTable';
import { BoardView, BoardViewProps } from '../../../molecules/BoardView';
import { FloatingActions } from '../../../molecules/FloatingActions';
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
      className={cn('w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans', className)}
    >
      {statusFilterBarProps ? (
        <>
          {(breadcrumbs?.length || boardProps || hasModernViews || headerActions?.length) && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-secondary-200 dark:border-secondary-800">
              <div>
                {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(boardProps || hasModernViews) && (
                  <ViewModeToggle mode={viewMode} modes={availableModes} onChange={handleToggle} size="sm" />
                )}
                {headerActions?.map((act) => (
                  <Button
                    key={act.actionName}
                    variant={act.isSecondary ? 'secondary' : 'primary'}
                    size="sm"
                    disabled={act.disabled}
                    onClick={act.onClick}
                    icon={act.actionIcon}
                  >
                    {act.actionLabel}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
            <div className="flex flex-col gap-0.5">
              <h1 className="text-2xl font-bold tracking-tight text-secondary-900 dark:text-white">
                {pageTitle}
              </h1>
              {pageSubtitle && (
                <p className="text-xs text-secondary-500 dark:text-secondary-400">
                  {pageSubtitle}
                </p>
              )}
            </div>
            <ActionManagerStatusFilterBar {...statusFilterBarProps} className="shrink-0" />
          </div>
        </>
      ) : (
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
