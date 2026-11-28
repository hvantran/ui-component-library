import React from 'react';
import { cn } from '../../../utils/cn';
import { Skeleton } from '../../atoms/Skeleton';
import { EmptyState } from '../../molecules/EmptyState';
import { Pagination } from '../../molecules/Pagination';
import { SearchBar } from '../../molecules/SearchBar';
import {
  ActionManagerActionItem,
  ActionManagerCard,
  ActionManagerLifecycleCallbacks,
} from '../ActionManagerCard';

export interface ActionManagerCardGridProps {
  actions: ActionManagerActionItem[];
  loading?: boolean;
  onActionClick?: (action: ActionManagerActionItem) => void;
  callbacks?: ActionManagerLifecycleCallbacks;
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

export const ActionManagerCardGrid: React.FC<ActionManagerCardGridProps> = ({
  actions,
  loading = false,
  onActionClick,
  callbacks,
  searchText,
  onSearchChange,
  emptyTitle = 'No actions found',
  emptyDescription = 'Try adjusting your status filter or create a new action.',
  totalCount,
  pageIndex = 0,
  pageSize = 12,
  onPageChange,
  className,
}) => {
  const totalElements = totalCount ?? actions.length;

  return (
    <div className={cn('space-y-4 font-sans', className)}>
      {(onSearchChange !== undefined || totalCount !== undefined) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {onSearchChange !== undefined && (
            <div className="w-full sm:w-72">
              <SearchBar
                value={searchText ?? ''}
                onChange={onSearchChange}
                placeholder="Filter actions..."
              />
            </div>
          )}
          {totalCount !== undefined && (
            <span className="text-xs text-secondary-500 dark:text-secondary-400 font-medium">
              {`${totalCount} action${totalCount === 1 ? '' : 's'}`}
            </span>
          )}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-56 rounded-2xl" />
          ))}
        </div>
      ) : actions.length === 0 ? (
        <div className="bg-surface-card-light dark:bg-surface-card-dark rounded-2xl border border-secondary-200 dark:border-secondary-800 p-8">
          <EmptyState title={emptyTitle} description={emptyDescription} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {actions.map((action) => (
            <ActionManagerCard
              key={action.hash}
              action={action}
              onClick={onActionClick}
              callbacks={callbacks}
            />
          ))}
        </div>
      )}

      {onPageChange && totalElements > pageSize && (
        <div className="rounded-xl overflow-hidden border border-secondary-200 dark:border-secondary-800">
          <Pagination
            pageIndex={pageIndex}
            pageSize={pageSize}
            totalElements={totalElements}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

ActionManagerCardGrid.displayName = 'ActionManagerCardGrid';
export default ActionManagerCardGrid;
