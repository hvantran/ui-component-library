import React from 'react';
import {
  Terminal as TerminalIcon,
  AlertTriangle,
  Clock,
  Loader2,
} from 'lucide-react';
import { Modal } from '../../atoms/Modal';
import { Button } from '../../atoms/Button';
import { JobStatusBadge } from '../../molecules/JobStatusBadge';
import { Terminal } from '../../molecules/Terminal';

export interface ActionManagerDryRunResult {
  jobName?: string;
  status: 'SUCCESS' | 'FAILURE';
  result?: unknown;
  elapsedTimeMs: number;
  errorMessage?: string;
  stackTrace?: string;
}

export interface ActionManagerDryRunResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  loading: boolean;
  result: ActionManagerDryRunResult | null;
  requestError?: string | null;
}

const formatResultPayload = (payload: unknown): string => {
  if (payload === null || payload === undefined) {
    return '';
  }
  if (typeof payload === 'string') {
    return payload;
  }
  try {
    return JSON.stringify(payload, null, 2);
  } catch {
    return String(payload);
  }
};

export const ActionManagerDryRunResultModal: React.FC<ActionManagerDryRunResultModalProps> = ({
  isOpen,
  onClose,
  loading,
  result,
  requestError,
}) => {
  const formattedOutput = formatResultPayload(result?.result);
  const effectiveError = requestError || result?.errorMessage || '';
  const hasFailure = Boolean(requestError) || result?.status === 'FAILURE';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="xl"
      title={
        <div className="flex items-center gap-3">
          <TerminalIcon className="w-5 h-5 text-primary-600" />
          <span>Dry-Run Result</span>
          {!loading && result && <JobStatusBadge status={result.status} />}
          {!loading && !result && requestError && <JobStatusBadge status="FAILURE" />}
        </div>
      }
      footer={
        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
      }
    >
      {loading ? (
        <div
          className="flex flex-col items-center justify-center py-10 gap-3 text-secondary-600 dark:text-secondary-300"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="w-7 h-7 animate-spin text-primary-600" />
          <span className="text-sm font-medium">Executing dry-run...</span>
        </div>
      ) : (
        <div className="space-y-4">
          {result && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-200 dark:border-secondary-800 text-xs">
              <div>
                <div className="text-secondary-500 uppercase tracking-wider font-medium">Job</div>
                <div className="mt-0.5 font-mono text-secondary-900 dark:text-secondary-100 truncate">
                  {result.jobName || '-'}
                </div>
              </div>
              <div>
                <div className="text-secondary-500 uppercase tracking-wider font-medium">Status</div>
                <div className="mt-0.5 font-mono text-secondary-900 dark:text-secondary-100">
                  {result.status}
                </div>
              </div>
              <div>
                <div className="text-secondary-500 uppercase tracking-wider font-medium flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Duration</span>
                </div>
                <div className="mt-0.5 font-mono text-secondary-900 dark:text-secondary-100">
                  {`${result.elapsedTimeMs} ms`}
                </div>
              </div>
            </div>
          )}

          {(!hasFailure || formattedOutput) && (
            <Terminal
              title="Output"
              variant={hasFailure ? 'default' : 'success'}
              content={formattedOutput}
              emptyText="No output returned."
            />
          )}

          {hasFailure && (
            <Terminal
              title="Error Details"
              variant="error"
              icon={<AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
              content={effectiveError || 'Dry run failed with an unknown error.'}
              maxHeightClassName="max-h-60"
            />
          )}

          {hasFailure && result?.stackTrace && (
            <Terminal
              title="Stack Trace"
              variant="error"
              icon={<AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
              content={result.stackTrace}
              collapsible={true}
              defaultExpanded={false}
              maxHeightClassName="max-h-64"
            />
          )}
        </div>
      )}
    </Modal>
  );
};

ActionManagerDryRunResultModal.displayName = 'ActionManagerDryRunResultModal';
export default ActionManagerDryRunResultModal;
