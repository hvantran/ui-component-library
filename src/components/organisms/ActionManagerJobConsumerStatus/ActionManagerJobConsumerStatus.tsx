import React from 'react';
import { Circle, PlusCircle, Radio } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { Tooltip } from '../../atoms/Tooltip';

export interface ActionManagerJobConsumerStatusProps {
  jobName: string;
  jobStatus: string;
  hasActiveConsumer?: boolean;
  onViewConfig?: () => void;
  onCreateConfig?: () => void;
  showLabel?: boolean;
  className?: string;
}

export const ActionManagerJobConsumerStatus: React.FC<ActionManagerJobConsumerStatusProps> = ({
  jobName,
  jobStatus,
  hasActiveConsumer = false,
  onViewConfig,
  onCreateConfig,
  showLabel = false,
  className,
}) => {
  if (hasActiveConsumer) {
    return (
      <div className={cn('inline-flex items-center gap-2 font-sans', className)}>
        <Tooltip content="Active Kafka consumer detected - Click to view configuration">
          <button
            type="button"
            aria-label={`View Kafka consumer configuration for ${jobName}`}
            onClick={(e) => {
              e.stopPropagation();
              onViewConfig?.();
            }}
            className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <Radio className="w-4 h-4 shrink-0" />
            {showLabel && <span className="text-xs font-medium">Active</span>}
          </button>
        </Tooltip>
      </div>
    );
  }

  if (jobStatus === 'ACTIVE') {
    return (
      <div className={cn('inline-flex items-center gap-2 font-sans', className)}>
        <Tooltip content="No active Kafka consumer - Click to create notifier">
          <button
            type="button"
            aria-label={`Create Kafka notifier for ${jobName}`}
            onClick={(e) => {
              e.stopPropagation();
              onCreateConfig?.();
            }}
            className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 shrink-0" />
            {showLabel && <span className="text-xs font-medium">Configure</span>}
          </button>
        </Tooltip>
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-2 font-sans', className)}>
      <Tooltip content="No active Kafka consumer">
        <span
          aria-label={`No active Kafka consumer for ${jobName}`}
          className="inline-flex items-center gap-1.5 text-secondary-400 dark:text-secondary-500"
        >
          <Circle className="w-4 h-4 shrink-0" />
          {showLabel && <span className="text-xs font-medium">Inactive</span>}
        </span>
      </Tooltip>
    </div>
  );
};

ActionManagerJobConsumerStatus.displayName = 'ActionManagerJobConsumerStatus';
export default ActionManagerJobConsumerStatus;
