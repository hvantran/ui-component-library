import React from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Loader,
  RefreshCw,
  Timer,
} from 'lucide-react';
import { ColumnMetadata } from '../../../types/metadata';
import { cn } from '../../../utils/cn';
import { Badge } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { Card } from '../../atoms/Card';
import { Spinner } from '../../atoms/Spinner';
import { EmptyState } from '../../molecules/EmptyState';
import { Chart } from '../../molecules/Chart';
import { StatCard } from '../../molecules/StatCard';
import { TextTruncate } from '../../molecules/TextTruncate';
import { DataTable } from '../DataTable';
import { PageHeader } from '../PageHeader';

export interface StatisticsFailingJob {
  jobId: string;
  jobName: string;
  actionId: string;
  actionName: string;
  failureNotes?: string;
  elapsedTimeMs: number;
  updatedAt: number;
}

export interface StatisticsFailingAction {
  actionId: string;
  actionName: string;
  failedJobsCount: number;
  totalJobsCount: number;
}

export interface ActionManagerStatisticsSummary {
  totalActions: number;
  totalJobs: number;
  successJobs: number;
  failedJobs: number;
  pendingJobs: number;
  processingJobs: number;
  averageElapsedTimeMs: number;
  averageElapsedTime: string;
  recentFailingJobs: StatisticsFailingJob[];
  topFailingActions: StatisticsFailingAction[];
  timestamp?: string;
}

export interface ActionManagerStatisticsDashboardProps {
  summary: ActionManagerStatisticsSummary | null;
  loading?: boolean;
  error?: string | null;
  onRefresh?: () => void;
  onNavigateToJob?: (actionId: string, jobId: string) => void;
  onNavigateToAction?: (actionId: string) => void;
  onNavigateToFailingJobs?: () => void;
  actionsHref?: string;
  className?: string;
}

export const ActionManagerStatisticsDashboard: React.FC<
  ActionManagerStatisticsDashboardProps
> = ({
  summary,
  loading = false,
  error = null,
  onRefresh,
  onNavigateToJob,
  onNavigateToAction,
  onNavigateToFailingJobs,
  actionsHref = '/actions',
  className,
}) => {
  const breadcrumbs = [
    { label: 'Actions', href: actionsHref },
    { label: 'Statistics' },
  ];

  const successRate =
    summary && summary.totalJobs > 0
      ? `${((summary.successJobs / summary.totalJobs) * 100).toFixed(1)}%`
      : '0.0%';

  const failingJobColumns: ColumnMetadata<StatisticsFailingJob>[] = [
    {
      id: 'jobId',
      label: 'Job ID',
      isHidden: true,
      isKeyColumn: true,
    },
    {
      id: 'jobName',
      label: 'Job Name',
      renderCell: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigateToJob?.(row.actionId, row.jobId)}
          className="px-0 font-medium text-primary-600 dark:text-primary-400 hover:underline"
        >
          {row.jobName || row.jobId}
        </Button>
      ),
    },
    {
      id: 'actionName',
      label: 'Action',
      renderCell: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigateToAction?.(row.actionId)}
          className="px-0 text-secondary-700 dark:text-secondary-300 hover:underline"
        >
          {row.actionName || row.actionId}
        </Button>
      ),
    },
    {
      id: 'failureNotes',
      label: 'Failure Notes',
      renderCell: (row) => (
        <TextTruncate text={row.failureNotes || 'No failure notes'} maxLength={60} />
      ),
    },
    {
      id: 'elapsedTimeMs',
      label: 'Duration',
      renderCell: (row) => <span>{`${row.elapsedTimeMs} ms`}</span>,
    },
    {
      id: 'updatedAt',
      label: 'Updated',
      renderCell: (row) => (
        <span>{row.updatedAt ? new Date(row.updatedAt).toLocaleString() : '-'}</span>
      ),
    },
    {
      id: 'actions',
      label: 'Inspect',
      renderCell: (row) => (
        <Button
          variant="outlined"
          size="sm"
          icon={<ExternalLink className="w-3.5 h-3.5" />}
          onClick={() => onNavigateToJob?.(row.actionId, row.jobId)}
        >
          View Job
        </Button>
      ),
    },
  ];

  const failingActionColumns: ColumnMetadata<StatisticsFailingAction>[] = [
    {
      id: 'actionId',
      label: 'Action ID',
      isHidden: true,
      isKeyColumn: true,
    },
    {
      id: 'actionName',
      label: 'Action Name',
      renderCell: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigateToAction?.(row.actionId)}
          className="px-0 font-medium text-primary-600 dark:text-primary-400 hover:underline"
        >
          {row.actionName || row.actionId}
        </Button>
      ),
    },
    {
      id: 'failedJobsCount',
      label: 'Failed Jobs',
      renderCell: (row) => <Badge variant="danger">{row.failedJobsCount}</Badge>,
    },
    {
      id: 'totalJobsCount',
      label: 'Total Jobs',
      renderCell: (row) => <span>{row.totalJobsCount}</span>,
    },
    {
      id: 'failureRate',
      label: 'Failure Rate',
      renderCell: (row) => {
        const rate =
          row.totalJobsCount > 0
            ? `${((row.failedJobsCount / row.totalJobsCount) * 100).toFixed(1)}%`
            : '0.0%';
        return <span>{rate}</span>;
      },
    },
  ];

  const headerActions = [
    ...(onNavigateToFailingJobs
      ? [
          {
            actionName: 'all-failing-jobs',
            actionLabel: 'All Failing Jobs',
            isSecondary: true,
            onClick: onNavigateToFailingJobs,
            actionIcon: <AlertTriangle className="w-4 h-4" />,
          },
        ]
      : []),
    ...(onRefresh
      ? [
          {
            actionName: 'refresh-statistics',
            actionLabel: 'Refresh',
            disabled: loading,
            onClick: onRefresh,
            actionIcon: (
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            ),
          },
        ]
      : []),
  ];

  return (
    <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6', className)}>
      <PageHeader
        title="Statistics & Metrics"
        subtitle="Job execution health, average duration, and failing job insights"
        breadcrumbs={breadcrumbs}
        actions={headerActions}
      />

      {error && (
        <Card className="p-4 border-error-300 bg-error-50 dark:bg-error-950/30 text-error-700 dark:text-error-300">
          {error}
        </Card>
      )}

      {loading && !summary ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <Spinner size="lg" />
          <p className="text-sm text-secondary-500">Loading statistics...</p>
        </div>
      ) : summary ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCard
              title="Total Jobs"
              value={summary.totalJobs}
              description={`${summary.totalActions} actions`}
              icon={<Layers className="w-4 h-4" />}
            />
            <StatCard
              title="Success"
              value={summary.successJobs}
              description={`${successRate} success rate`}
              icon={<CheckCircle2 className="w-4 h-4 text-success-600" />}
            />
            <StatCard
              title="Failed"
              value={summary.failedJobs}
              icon={<AlertTriangle className="w-4 h-4 text-error-600" />}
              footer={
                onNavigateToFailingJobs ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onNavigateToFailingJobs}
                    className="px-0 h-auto text-xs text-error-600 dark:text-error-400 hover:underline"
                  >
                    Inspect failed jobs
                  </Button>
                ) : undefined
              }
            />
            <StatCard
              title="Pending"
              value={summary.pendingJobs}
              icon={<Clock className="w-4 h-4 text-warning-600" />}
            />
            <StatCard
              title="Processing"
              value={summary.processingJobs}
              icon={<Loader className="w-4 h-4 text-primary-600" />}
            />
            <StatCard
              title="Avg Duration"
              value={summary.averageElapsedTime}
              description={`${Math.round(summary.averageElapsedTimeMs)} ms`}
              icon={<Timer className="w-4 h-4" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Chart
              type="donut"
              title="Job Status Distribution"
              subtitle="Breakdown across all tracked jobs"
              centerValue={summary.totalJobs}
              centerLabel="Total Jobs"
              emptyMessage="No jobs recorded yet"
              data={[
                { label: 'Success', value: summary.successJobs, color: '#22c55e' },
                { label: 'Failed', value: summary.failedJobs, color: '#ef4444' },
                { label: 'Pending', value: summary.pendingJobs, color: '#f59e0b' },
                { label: 'Processing', value: summary.processingJobs, color: '#3b82f6' },
              ]}
            />
            <Chart
              type="bar"
              title="Failures by Action"
              subtitle="Top failing actions by failed job count"
              emptyMessage="No failing actions"
              data={summary.topFailingActions.map((action) => ({
                label: action.actionName || action.actionId,
                value: action.failedJobsCount,
                color: '#ef4444',
                hint: `${action.failedJobsCount} / ${action.totalJobsCount} failed`,
              }))}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-error-500" />
                  <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    Recent Failing Jobs
                  </h2>
                </div>
                <Badge variant="danger">{summary.recentFailingJobs.length}</Badge>
              </div>
              {summary.recentFailingJobs.length > 0 ? (
                <DataTable
                  name="recent-failing-jobs"
                  keyColumn="jobId"
                  columns={failingJobColumns}
                  pagingOptions={{
                    pageIndex: 0,
                    pageSize: 10,
                    orderBy: '-updatedAt',
                    rowsPerPageOptions: [10, 25, 50],
                    onPageChange: () => {},
                  }}
                  pagingResult={{
                    content: summary.recentFailingJobs,
                    totalElements: summary.recentFailingJobs.length,
                  }}
                />
              ) : (
                <EmptyState
                  title="No failing jobs"
                  description="All jobs are currently healthy."
                />
              )}
            </Card>

            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-warning-500" />
                  <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    Top Failing Actions
                  </h2>
                </div>
                <Badge variant="warning">{summary.topFailingActions.length}</Badge>
              </div>
              {summary.topFailingActions.length > 0 ? (
                <DataTable
                  name="top-failing-actions"
                  keyColumn="actionId"
                  columns={failingActionColumns}
                  pagingOptions={{
                    pageIndex: 0,
                    pageSize: 10,
                    orderBy: '-failedJobsCount',
                    rowsPerPageOptions: [10, 25, 50],
                    onPageChange: () => {},
                  }}
                  pagingResult={{
                    content: summary.topFailingActions,
                    totalElements: summary.topFailingActions.length,
                  }}
                />
              ) : (
                <EmptyState
                  title="No failing actions"
                  description="No actions have failed jobs."
                />
              )}
            </Card>
          </div>
        </>
      ) : null}
    </div>
  );
};

ActionManagerStatisticsDashboard.displayName = 'ActionManagerStatisticsDashboard';
export default ActionManagerStatisticsDashboard;
