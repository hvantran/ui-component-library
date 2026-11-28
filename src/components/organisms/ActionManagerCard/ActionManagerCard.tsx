import React from 'react';
import {
  Archive,
  CheckCircle,
  Circle,
  Download,
  PauseCircle,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { cn } from '../../../utils/cn';
import { ProgressBar } from '../../atoms/ProgressBar';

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

export const ACTION_STATUS_META: Record<
  ActionManagerStatus,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    iconClass: string;
  }
> = {
  INITIAL: {
    label: 'INITIAL',
    icon: Circle,
    badgeClass: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300',
    iconClass: 'text-secondary-500',
  },
  ACTIVE: {
    label: 'ACTIVE',
    icon: CheckCircle,
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
    iconClass: 'text-emerald-500',
  },
  PAUSED: {
    label: 'PAUSED',
    icon: PauseCircle,
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
    iconClass: 'text-amber-500',
  },
  ARCHIVED: {
    label: 'ARCHIVED',
    icon: Archive,
    badgeClass: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400',
    iconClass: 'text-secondary-400',
  },
  DELETED: {
    label: 'DELETED',
    icon: Trash2,
    badgeClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
    iconClass: 'text-rose-500',
  },
};

export function getActionHealth(action: ActionManagerActionItem): 'Healthy' | 'Warning' | 'Critical' {
  const total = action.numberOfJobs || 1;
  const failureRate = action.numberOfFailureJobs / total;
  if (failureRate > 0.3 || action.numberOfFailureJobs > 0) return 'Critical';
  if (action.numberOfPendingJobs > action.numberOfJobs * 0.5) return 'Warning';
  return 'Healthy';
}

export function getActionSuccessRate(action: ActionManagerActionItem): number {
  if (!action.numberOfJobs) return 0;
  return Math.round((action.numberOfSuccessJobs / action.numberOfJobs) * 100);
}

export function formatActionTimestamp(timestamp?: number): string {
  if (!timestamp) return '—';
  const ms = timestamp > 1e12 ? timestamp : timestamp * 1000;
  return new Date(ms).toISOString().split('T')[0];
}

export interface ActionLifecycleButtonsProps {
  action: ActionManagerActionItem;
  callbacks?: ActionManagerLifecycleCallbacks;
  compact?: boolean;
}

export const ActionLifecycleButtons: React.FC<ActionLifecycleButtonsProps> = ({
  action,
  callbacks,
  compact = true,
}) => {
  if (!callbacks) return null;
  const btnClass = compact
    ? 'p-1.5 rounded-lg text-secondary-500 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors'
    : 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-secondary-200 dark:border-secondary-700 hover:bg-secondary-50 dark:hover:bg-secondary-800 text-xs font-medium text-secondary-700 dark:text-secondary-200 transition-colors';

  const status = action.status as ActionManagerStatus;

  return (
    <div className="inline-flex items-center gap-1 flex-wrap">
      {status === 'ACTIVE' && callbacks.onPause && (
        <button
          type="button"
          aria-label="Pause action"
          title="Pause action"
          onClick={(e) => {
            e.stopPropagation();
            callbacks.onPause?.(action);
          }}
          className={cn(btnClass, 'hover:text-amber-600 dark:hover:text-amber-400')}
        >
          <PauseCircle className="w-4 h-4" />
          {!compact && <span>Pause</span>}
        </button>
      )}

      {(status === 'INITIAL' || status === 'PAUSED' || status === 'ARCHIVED' || status === 'DELETED') &&
        callbacks.onRestore && (
          <button
            type="button"
            aria-label={status === 'INITIAL' ? 'Activate action' : 'Restore action'}
            title={status === 'INITIAL' ? 'Activate action' : 'Restore action'}
            onClick={(e) => {
              e.stopPropagation();
              callbacks.onRestore?.(action);
            }}
            className={cn(btnClass, 'hover:text-emerald-600 dark:hover:text-emerald-400')}
          >
            <RotateCcw className="w-4 h-4" />
            {!compact && <span>{status === 'INITIAL' ? 'Activate' : 'Restore'}</span>}
          </button>
        )}

      {status !== 'ARCHIVED' && status !== 'DELETED' && callbacks.onArchive && (
        <button
          type="button"
          aria-label="Archive action"
          title="Archive action"
          onClick={(e) => {
            e.stopPropagation();
            callbacks.onArchive?.(action);
          }}
          className={cn(btnClass, 'hover:text-secondary-900 dark:hover:text-white')}
        >
          <Archive className="w-4 h-4" />
          {!compact && <span>Archive</span>}
        </button>
      )}

      {callbacks.onExport && (
        <button
          type="button"
          aria-label="Export action"
          title="Export action"
          onClick={(e) => {
            e.stopPropagation();
            callbacks.onExport?.(action);
          }}
          className={cn(btnClass, 'hover:text-primary-600 dark:hover:text-primary-400')}
        >
          <Download className="w-4 h-4" />
          {!compact && <span>Export</span>}
        </button>
      )}

      {callbacks.onDelete && (
        <button
          type="button"
          aria-label={status === 'DELETED' ? 'Permanently delete action' : 'Delete action'}
          title={status === 'DELETED' ? 'Permanently delete action' : 'Delete action'}
          onClick={(e) => {
            e.stopPropagation();
            callbacks.onDelete?.(action);
          }}
          className={cn(btnClass, 'hover:text-rose-600 dark:hover:text-rose-400')}
        >
          <Trash2 className="w-4 h-4" />
          {!compact && <span>Delete</span>}
        </button>
      )}
    </div>
  );
};

export interface ActionManagerCardProps {
  action: ActionManagerActionItem;
  onClick?: (action: ActionManagerActionItem) => void;
  callbacks?: ActionManagerLifecycleCallbacks;
  selected?: boolean;
  className?: string;
}

export const ActionManagerCard: React.FC<ActionManagerCardProps> = ({
  action,
  onClick,
  callbacks,
  selected = false,
  className,
}) => {
  const statusKey = (action.status as ActionManagerStatus) in ACTION_STATUS_META
    ? (action.status as ActionManagerStatus)
    : 'INITIAL';
  const meta = ACTION_STATUS_META[statusKey];
  const StatusIcon = meta.icon;
  const health = getActionHealth(action);
  const successRate = getActionSuccessRate(action);

  const healthDotClass =
    health === 'Critical'
      ? 'bg-rose-500'
      : health === 'Warning'
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(action)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(action);
        }
      }}
      className={cn(
        'bg-surface-card-light dark:bg-surface-card-dark rounded-2xl border p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between cursor-pointer font-sans text-left',
        selected
          ? 'border-primary-500 ring-2 ring-primary-500/20'
          : health === 'Critical'
            ? 'border-rose-200 dark:border-rose-900/50 hover:border-rose-300'
            : 'border-secondary-200 dark:border-secondary-800 hover:border-primary-300 dark:hover:border-primary-700',
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full',
                meta.badgeClass
              )}
            >
              <StatusIcon className={cn('w-3 h-3', meta.iconClass)} />
              <span>{meta.label}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-secondary-500 dark:text-secondary-400">
              <span className={cn('w-2 h-2 rounded-full', healthDotClass)} />
              <span>{health}</span>
            </span>
          </div>

          {callbacks?.onToggleFavorite && (
            <button
              type="button"
              aria-label={action.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              onClick={(e) => {
                e.stopPropagation();
                callbacks.onToggleFavorite?.(action);
              }}
              className="p-1 rounded-full text-secondary-400 hover:text-amber-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
            >
              <Star
                className={cn(
                  'w-4 h-4',
                  action.isFavorite ? 'text-amber-400 fill-amber-400' : ''
                )}
              />
            </button>
          )}
        </div>

        <h3 className="text-sm font-bold text-secondary-900 dark:text-white mt-2.5 break-words">
          {action.name}
        </h3>
        {action.description && (
          <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-1 line-clamp-2">
            {action.description}
          </p>
        )}

        <div className="mt-3">
          <div className="flex justify-between text-[11px] text-secondary-500 dark:text-secondary-400 mb-1">
            <span>Success Rate</span>
            <span className="font-semibold text-secondary-800 dark:text-secondary-200">
              {action.numberOfJobs > 0 ? `${successRate}%` : '—'}
            </span>
          </div>
          <ProgressBar
            value={successRate}
            variant={health === 'Critical' ? 'danger' : health === 'Warning' ? 'warning' : 'success'}
            size="sm"
          />
        </div>

        <div className="mt-3.5 grid grid-cols-4 gap-1.5 py-2 px-2.5 bg-secondary-50 dark:bg-secondary-900/60 rounded-xl text-center">
          <div>
            <span className="text-[10px] text-secondary-400 uppercase font-semibold block">Jobs</span>
            <span className="text-xs font-bold text-secondary-800 dark:text-secondary-100">
              {action.numberOfJobs}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-secondary-400 uppercase font-semibold block">Success</span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {action.numberOfSuccessJobs}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-secondary-400 uppercase font-semibold block">Failed</span>
            <span
              className={cn(
                'text-xs font-bold',
                action.numberOfFailureJobs > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-secondary-400'
              )}
            >
              {action.numberOfFailureJobs}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-secondary-400 uppercase font-semibold block">Pending</span>
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
              {action.numberOfPendingJobs}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-secondary-100 dark:border-secondary-800 flex items-center justify-between gap-2 text-xs">
        <span className="text-secondary-400 text-[11px]">
          {formatActionTimestamp(action.createdAt)}
        </span>
        <ActionLifecycleButtons action={action} callbacks={callbacks} compact={true} />
      </div>
    </div>
  );
};

ActionManagerCard.displayName = 'ActionManagerCard';
export default ActionManagerCard;
