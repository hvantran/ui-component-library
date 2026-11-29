import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { Button } from '../../atoms/Button';
import { Skeleton } from '../../atoms/Skeleton';
import { Spinner } from '../../atoms/Spinner';
import { EmptyState } from '../../molecules/EmptyState';
import { SearchBar } from '../../molecules/SearchBar';
import {
  ACTION_STATUS_META,
  ActionLifecycleButtons,
  ActionManagerActionItem,
  ActionManagerLifecycleCallbacks,
  ActionManagerRecentJob,
  ActionManagerStatus,
  formatActionTimestamp,
  getActionSuccessRate,
} from '../ActionManagerCard';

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

export const ActionManagerWorkspace: React.FC<ActionManagerWorkspaceProps> = ({
  actions,
  selectedHash,
  onSelectAction,
  onOpenDetail,
  callbacks,
  recentJobs = [],
  recentJobsLoading = false,
  onJobClick,
  loading = false,
  showSearch = true,
  searchText,
  onSearchChange,
  className,
}) => {
  const [internalSearch, setInternalSearch] = React.useState('');
  const effectiveSearch = searchText !== undefined ? searchText : internalSearch;
  const handleSearchChange = onSearchChange ?? setInternalSearch;

  const visibleActions = React.useMemo(() => {
    if (onSearchChange || !effectiveSearch.trim()) return actions;
    const q = effectiveSearch.trim().toLowerCase();
    return actions.filter(
      (a) => a.name.toLowerCase().includes(q) || a.hash.toLowerCase().includes(q)
    );
  }, [actions, effectiveSearch, onSearchChange]);

  const selected =
    visibleActions.find((a) => a.hash === selectedHash) ||
    (visibleActions.length > 0 ? visibleActions[0] : undefined);

  const renderStatusBadge = (statusStr: string) => {
    const key = (statusStr as ActionManagerStatus) in ACTION_STATUS_META
      ? (statusStr as ActionManagerStatus)
      : 'INITIAL';
    const meta = ACTION_STATUS_META[key];
    const StatusIcon = meta.icon;
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0',
          meta.badgeClass
        )}
      >
        <StatusIcon className={cn('w-3 h-3', meta.iconClass)} />
        <span>{meta.label}</span>
      </span>
    );
  };

  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[560px] font-sans', className)}>
      {/* Left: Master List */}
      <div className="lg:col-span-5 bg-surface-card-light dark:bg-surface-card-dark border border-secondary-200 dark:border-secondary-800 rounded-2xl p-4 flex flex-col">
        {showSearch && (
          <div className="pb-3 border-b border-secondary-100 dark:border-secondary-800">
            <SearchBar
              value={effectiveSearch}
              onChange={handleSearchChange}
              placeholder="Search actions by name or hash..."
              className="rounded-lg max-w-none"
            />
          </div>
        )}

        <div className="divide-y divide-secondary-100 dark:divide-secondary-800 overflow-y-auto flex-1 mt-2 space-y-1 max-h-[540px]">
          {loading ? (
            <div className="space-y-2 py-2">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-16 rounded-xl" />
              ))}
            </div>
          ) : visibleActions.length === 0 ? (
            <div className="py-10">
              <EmptyState title="No actions found" description="Try another filter or search query." />
            </div>
          ) : (
            visibleActions.map((action) => {
              const isSelected = selected?.hash === action.hash;
              const key = (action.status as ActionManagerStatus) in ACTION_STATUS_META
                ? (action.status as ActionManagerStatus)
                : 'INITIAL';
              const meta = ACTION_STATUS_META[key];
              const StatusIcon = meta.icon;
              const passRate = getActionSuccessRate(action);

              return (
                <button
                  key={action.hash}
                  type="button"
                  onClick={() => onSelectAction(action)}
                  className={cn(
                    'w-full text-left p-3 rounded-xl cursor-pointer transition-colors border',
                    isSelected
                      ? 'bg-primary-50/70 dark:bg-primary-950/30 border-primary-200 dark:border-primary-800'
                      : 'border-transparent hover:bg-secondary-50 dark:hover:bg-secondary-800/50'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <StatusIcon className={cn('w-3.5 h-3.5 shrink-0', meta.iconClass)} />
                      <span className="text-xs font-bold text-secondary-900 dark:text-white truncate">
                        {action.name}
                      </span>
                      {action.isFavorite && (
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                      )}
                    </div>
                    {renderStatusBadge(action.status)}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-secondary-500 dark:text-secondary-400 mt-2 font-medium">
                    <span>{action.numberOfJobs} jobs</span>
                    <span
                      className={cn(
                        action.numberOfFailureJobs > 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      )}
                    >
                      {action.numberOfJobs > 0 ? `${passRate}% pass` : 'No runs yet'}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Focused Hero Detail Panel */}
      <div className="lg:col-span-7 bg-surface-card-light dark:bg-surface-card-dark border border-secondary-200 dark:border-secondary-800 rounded-2xl p-6 flex flex-col justify-between">
        {!selected ? (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              title="Select an action"
              description="Choose an action from the list to inspect its health and recent jobs."
            />
          </div>
        ) : (
          <>
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-secondary-100 dark:border-secondary-800">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {renderStatusBadge(selected.status)}
                    <h2 className="text-lg font-bold text-secondary-900 dark:text-white">
                      {selected.name}
                    </h2>
                    {callbacks?.onToggleFavorite && (
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={selected.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                        onClick={() => callbacks.onToggleFavorite?.(selected)}
                        icon={
                          <Star
                            className={cn(
                              'w-4 h-4',
                              selected.isFavorite ? 'text-amber-400 fill-amber-400' : ''
                            )}
                          />
                        }
                        className="p-1 gap-0 rounded-full text-secondary-400 hover:text-amber-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
                      />
                    )}
                  </div>
                  {selected.description && (
                    <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-1">
                      {selected.description}
                    </p>
                  )}
                  <p className="text-[11px] text-secondary-400 mt-1">
                    Hash:{' '}
                    <code className="bg-secondary-100 dark:bg-secondary-800 px-1.5 py-0.5 rounded text-secondary-700 dark:text-secondary-300">
                      {selected.hash}
                    </code>
                  </p>
                </div>

                <ActionLifecycleButtons action={selected} callbacks={callbacks} compact={false} />
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
                <div className="bg-secondary-50 dark:bg-secondary-900/60 rounded-xl p-3 border border-secondary-100 dark:border-secondary-800">
                  <span className="text-[11px] text-secondary-500 font-medium block">Success Rate</span>
                  <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 block">
                    {selected.numberOfJobs > 0 ? `${getActionSuccessRate(selected)}%` : '—'}
                  </span>
                </div>
                <div className="bg-secondary-50 dark:bg-secondary-900/60 rounded-xl p-3 border border-secondary-100 dark:border-secondary-800">
                  <span className="text-[11px] text-secondary-500 font-medium block">Total Jobs</span>
                  <span className="text-xl font-bold text-secondary-900 dark:text-white mt-1 block">
                    {selected.numberOfJobs}
                  </span>
                </div>
                <div className="bg-secondary-50 dark:bg-secondary-900/60 rounded-xl p-3 border border-secondary-100 dark:border-secondary-800">
                  <span className="text-[11px] text-secondary-500 font-medium block">Failed</span>
                  <span
                    className={cn(
                      'text-xl font-bold mt-1 block',
                      selected.numberOfFailureJobs > 0
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-secondary-900 dark:text-white'
                    )}
                  >
                    {selected.numberOfFailureJobs}
                  </span>
                </div>
                <div className="bg-secondary-50 dark:bg-secondary-900/60 rounded-xl p-3 border border-secondary-100 dark:border-secondary-800">
                  <span className="text-[11px] text-secondary-500 font-medium block">Scheduled</span>
                  <span className="text-xl font-bold text-primary-600 dark:text-primary-400 mt-1 block">
                    {selected.numberOfScheduleJobs}
                  </span>
                </div>
              </div>

              {/* Recent Job Executions */}
              <h4 className="text-xs font-bold text-secondary-800 dark:text-secondary-200 uppercase tracking-wider mb-2">
                Recent Job Executions
              </h4>
              <div className="border border-secondary-200 dark:border-secondary-800 rounded-xl overflow-hidden text-xs">
                {recentJobsLoading ? (
                  <div className="p-6 flex items-center justify-center gap-2 text-secondary-500">
                    <Spinner size="sm" />
                    <span>Loading recent jobs...</span>
                  </div>
                ) : recentJobs.length === 0 ? (
                  <div className="p-6 text-center text-secondary-400">
                    No recent job executions recorded.
                  </div>
                ) : (
                  <>
                    <div className="bg-secondary-50 dark:bg-secondary-900/70 px-3 py-2 font-semibold text-secondary-600 dark:text-secondary-400 grid grid-cols-3">
                      <span>Job Name</span>
                      <span className="text-center">Execution</span>
                      <span className="text-right">Started</span>
                    </div>
                    <div className="divide-y divide-secondary-100 dark:divide-secondary-800">
                      {recentJobs.map((job) => {
                        const exec = (job.executionStatus || job.status || '').toUpperCase();
                        const isFail = exec.includes('FAIL') || exec.includes('ERROR');
                        const isSuccess = exec.includes('SUCCESS') || exec.includes('COMPLET');
                        return (
                          <button
                            key={job.hash}
                            type="button"
                            onClick={() => onJobClick?.(job, selected)}
                            className="w-full px-3 py-2.5 grid grid-cols-3 items-center hover:bg-secondary-50/70 dark:hover:bg-secondary-800/50 text-left transition-colors"
                          >
                            <span className="font-medium text-secondary-800 dark:text-secondary-200 truncate pr-2">
                              {job.name || job.hash}
                            </span>
                            <span className="text-center">
                              <span
                                className={cn(
                                  'px-2 py-0.5 rounded-full text-[10px] font-bold',
                                  isFail
                                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                                    : isSuccess
                                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                      : 'bg-secondary-100 text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300'
                                )}
                              >
                                {exec || 'UNKNOWN'}
                              </span>
                            </span>
                            <span className="text-right text-secondary-400 text-[11px]">
                              {formatActionTimestamp(job.startedAt || job.updatedAt)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-secondary-100 dark:border-secondary-800 flex items-center justify-between text-xs">
              {onOpenDetail ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onOpenDetail(selected)}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                  iconPlacement="right"
                  className="px-0 py-0 gap-1 text-xs text-primary-600 dark:text-primary-400 font-semibold hover:bg-transparent hover:text-primary-700 dark:hover:text-primary-300 hover:underline"
                >
                  Open Full Action Details
                </Button>
              ) : (
                <span />
              )}
              <span className="text-secondary-400 text-[11px]">
                Created: {formatActionTimestamp(selected.createdAt)}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

ActionManagerWorkspace.displayName = 'ActionManagerWorkspace';
export default ActionManagerWorkspace;
