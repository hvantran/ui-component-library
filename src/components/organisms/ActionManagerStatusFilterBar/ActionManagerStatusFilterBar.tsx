import React from 'react';
import { Archive, CheckCircle, Circle, Layers, PauseCircle, Trash2 } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { ActionManagerStatus } from '../ActionManagerCard';

export type ActionStatusFilterValue = 'ALL' | ActionManagerStatus;

export interface ActionManagerStatusFilterBarProps {
  activeStatus: ActionStatusFilterValue;
  onStatusChange: (status: ActionStatusFilterValue) => void;
  counts?: Partial<Record<ActionStatusFilterValue, number>>;
  className?: string;
}

const FILTER_OPTIONS: Array<{
  value: ActionStatusFilterValue;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  iconClass: string;
  countClass: string;
}> = [
  {
    value: 'ALL',
    label: 'All',
    icon: Layers,
    iconClass: 'text-primary-600 dark:text-primary-400',
    countClass: 'bg-primary-100 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300',
  },
  {
    value: 'INITIAL',
    label: 'Initial',
    icon: Circle,
    iconClass: 'text-secondary-500',
    countClass: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300',
  },
  {
    value: 'ACTIVE',
    label: 'Active',
    icon: CheckCircle,
    iconClass: 'text-emerald-500',
    countClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
  {
    value: 'PAUSED',
    label: 'Paused',
    icon: PauseCircle,
    iconClass: 'text-amber-500',
    countClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  },
  {
    value: 'ARCHIVED',
    label: 'Archived',
    icon: Archive,
    iconClass: 'text-secondary-400',
    countClass: 'bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400',
  },
  {
    value: 'DELETED',
    label: 'Deleted',
    icon: Trash2,
    iconClass: 'text-rose-500',
    countClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
  },
];

export const ActionManagerStatusFilterBar: React.FC<ActionManagerStatusFilterBarProps> = ({
  activeStatus,
  onStatusChange,
  counts,
  className,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Action status filter"
      className={cn(
        'inline-flex flex-wrap items-center gap-1.5 bg-surface-card-light dark:bg-surface-card-dark p-1.5 rounded-xl border border-secondary-200 dark:border-secondary-800 shadow-xs text-xs font-medium font-sans',
        className
      )}
    >
      {FILTER_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = activeStatus === opt.value;
        const count = counts?.[opt.value];

        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onStatusChange(opt.value)}
            className={cn(
              'px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/20',
              isActive
                ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300 font-semibold'
                : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-800/60 hover:text-secondary-900 dark:hover:text-white'
            )}
          >
            <Icon className={cn('w-3.5 h-3.5 shrink-0', opt.iconClass)} />
            <span>{opt.label}</span>
            {count !== undefined && (
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded-full text-[10px] font-semibold leading-none',
                  opt.countClass
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

ActionManagerStatusFilterBar.displayName = 'ActionManagerStatusFilterBar';
export default ActionManagerStatusFilterBar;
