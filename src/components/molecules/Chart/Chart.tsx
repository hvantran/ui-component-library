import React from 'react';
import { cn } from '../../../utils/cn';
import { Card } from '../../atoms/Card';

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  hint?: string;
}

export interface ChartProps {
  type?: 'bar' | 'donut';
  title?: string;
  subtitle?: string;
  data: ChartDataPoint[];
  emptyMessage?: string;
  showLegend?: boolean;
  centerLabel?: string;
  centerValue?: string | number;
  maxValue?: number;
  className?: string;
}

const DEFAULT_COLORS = [
  '#3b82f6',
  '#22c55e',
  '#ef4444',
  '#f59e0b',
  '#8b5cf6',
  '#06b6d4',
];

export const Chart: React.FC<ChartProps> = ({
  type = 'bar',
  title,
  subtitle,
  data,
  emptyMessage = 'No data available',
  showLegend = true,
  centerLabel,
  centerValue,
  maxValue,
  className,
}) => {
  const total = data.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  const effectiveMax =
    maxValue ?? Math.max(...data.map((d) => Math.max(0, d.value)), 0);

  const renderDonut = () => {
    const size = 160;
    const strokeWidth = 22;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    let cumulativeOffset = 0;

    return (
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={title || 'Donut chart'}
            className="-rotate-90"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-secondary-200 dark:text-secondary-800"
            />
            {total > 0 &&
              data.map((item, idx) => {
                const value = Math.max(0, item.value);
                if (value === 0) return null;
                const segmentLength = (value / total) * circumference;
                const dashArray = `${segmentLength} ${circumference - segmentLength}`;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += segmentLength;
                const color = item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];

                return (
                  <circle
                    key={item.label}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                  />
                );
              })}
          </svg>
          {(centerValue !== undefined || centerLabel) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              {centerValue !== undefined && (
                <span className="text-xl font-bold text-secondary-900 dark:text-white">
                  {centerValue}
                </span>
              )}
              {centerLabel && (
                <span className="text-xs text-secondary-500 dark:text-secondary-400">
                  {centerLabel}
                </span>
              )}
            </div>
          )}
        </div>

        {showLegend && (
          <div className="flex-1 w-full space-y-2">
            {data.map((item, idx) => {
              const color = item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
              const pct = total > 0 ? ((Math.max(0, item.value) / total) * 100).toFixed(1) : '0.0';
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-sm gap-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="truncate text-secondary-700 dark:text-secondary-300">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 font-medium text-secondary-900 dark:text-white">
                    <span>{item.value}</span>
                    <span className="text-xs text-secondary-500 dark:text-secondary-400">
                      {`(${pct}%)`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderBars = () => {
    return (
      <div className="space-y-3" role="img" aria-label={title || 'Bar chart'}>
        {data.map((item, idx) => {
          const value = Math.max(0, item.value);
          const pct = effectiveMax > 0 ? Math.min(100, (value / effectiveMax) * 100) : 0;
          const color = item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];

          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-sm gap-2">
                <span className="truncate font-medium text-secondary-700 dark:text-secondary-300">
                  {item.label}
                </span>
                <span className="text-xs font-medium text-secondary-600 dark:text-secondary-400 flex-shrink-0">
                  {item.hint ?? value}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-secondary-100 dark:bg-secondary-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const isEmpty = data.length === 0 || (type === 'donut' && total === 0 && !centerValue);

  return (
    <Card className={cn('p-5 space-y-4 font-sans', className)}>
      {(title || subtitle) && (
        <div>
          {title && (
            <h3 className="text-base font-semibold text-secondary-900 dark:text-white">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {isEmpty ? (
        <p className="text-sm text-secondary-500 dark:text-secondary-400 py-6 text-center">
          {emptyMessage}
        </p>
      ) : type === 'donut' ? (
        renderDonut()
      ) : (
        renderBars()
      )}
    </Card>
  );
};

Chart.displayName = 'Chart';
export default Chart;
