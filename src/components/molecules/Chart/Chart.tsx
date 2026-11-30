import React, { useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { cn } from '../../../utils/cn';
import { Card } from '../../atoms/Card';

export type ChartType = 'bar' | 'column' | 'line' | 'area' | 'pie' | 'donut';

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  hint?: string;
}

export interface ChartSeries {
  name: string;
  data: number[];
  color?: string;
}

export interface ChartProps {
  type?: ChartType;
  title?: string;
  subtitle?: string;
  data?: ChartDataPoint[];
  series?: ChartSeries[];
  categories?: string[];
  emptyMessage?: string;
  showLegend?: boolean;
  centerLabel?: string;
  centerValue?: string | number;
  height?: number;
  yAxisTitle?: string;
  options?: Highcharts.Options;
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
  data = [],
  series,
  categories,
  emptyMessage = 'No data available',
  showLegend = true,
  centerLabel,
  centerValue,
  height = 260,
  yAxisTitle,
  options: customOptions,
  className,
}) => {
  const isPieOrDonut = type === 'pie' || type === 'donut';
  const total = data.reduce((sum, item) => sum + Math.max(0, item.value), 0);

  const hasMultiSeries = Boolean(series && series.length > 0);
  const isEmpty = hasMultiSeries
    ? series!.every((s) => s.data.length === 0)
    : data.length === 0 || (isPieOrDonut && total === 0 && !centerValue);

  const chartOptions: Highcharts.Options = useMemo(() => {
    const highchartsType: Highcharts.SeriesOptionsType['type'] =
      type === 'donut' ? 'pie' : type;

    const baseOptions: Highcharts.Options = {
      chart: {
        type: highchartsType,
        height,
        backgroundColor: 'transparent',
        style: {
          fontFamily: 'inherit',
        },
      },
      title: {
        text: undefined,
      },
      credits: {
        enabled: false,
      },
      legend: {
        enabled: isPieOrDonut ? showLegend : hasMultiSeries && showLegend,
        itemStyle: {
          color: '#64748b',
          fontWeight: '500',
          fontSize: '12px',
        },
        itemHoverStyle: {
          color: '#0f172a',
        },
      },
      tooltip: isPieOrDonut
        ? {
            pointFormat: '<b>{point.y}</b> ({point.percentage:.1f}%)',
          }
        : {
            shared: hasMultiSeries,
          },
      plotOptions: {
        pie: {
          innerSize: type === 'donut' ? '62%' : '0%',
          borderWidth: 0,
          dataLabels: {
            enabled: false,
          },
          showInLegend: showLegend,
        },
        bar: {
          borderRadius: 4,
          borderWidth: 0,
        },
        column: {
          borderRadius: 4,
          borderWidth: 0,
        },
        line: {
          marker: {
            radius: 4,
          },
        },
        area: {
          fillOpacity: 0.18,
          marker: {
            radius: 3,
          },
        },
      },
    };

    if (isPieOrDonut) {
      baseOptions.series = [
        {
          type: 'pie',
          name: title || 'Value',
          data: data.map((item, idx) => ({
            name: item.label,
            y: Math.max(0, item.value),
            color: item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
          })),
        },
      ];

      if (type === 'donut' && (centerValue !== undefined || centerLabel)) {
        const valueHtml =
          centerValue !== undefined
            ? `<div style="font-size:20px;font-weight:700;line-height:1.1">${centerValue}</div>`
            : '';
        const labelHtml = centerLabel
          ? `<div style="font-size:11px;color:#64748b;margin-top:2px">${centerLabel}</div>`
          : '';
        baseOptions.subtitle = {
          text: `${valueHtml}${labelHtml}`,
          align: 'center',
          verticalAlign: 'middle',
          useHTML: true,
          y: showLegend ? -12 : 4,
        };
      }
    } else {
      const resolvedCategories =
        categories ?? data.map((item) => item.label);

      baseOptions.xAxis = {
        categories: resolvedCategories,
        lineColor: '#e2e8f0',
        tickColor: '#e2e8f0',
        labels: {
          style: {
            color: '#64748b',
            fontSize: '12px',
          },
        },
      };

      baseOptions.yAxis = {
        title: {
          text: yAxisTitle ?? undefined,
          style: {
            color: '#64748b',
            fontSize: '12px',
          },
        },
        gridLineColor: 'rgba(148, 163, 184, 0.2)',
        labels: {
          style: {
            color: '#64748b',
            fontSize: '12px',
          },
        },
      };

      if (hasMultiSeries) {
        baseOptions.series = series!.map((s, idx) => ({
          type: highchartsType as 'bar' | 'column' | 'line' | 'area',
          name: s.name,
          data: s.data,
          color: s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
        }));
      } else {
        baseOptions.series = [
          {
            type: highchartsType as 'bar' | 'column' | 'line' | 'area',
            name: title || 'Value',
            data: data.map((item, idx) => ({
              name: item.label,
              y: Math.max(0, item.value),
              color: item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
              custom: item.hint ? { hint: item.hint } : undefined,
            })),
          },
        ];
        baseOptions.tooltip = {
          pointFormatter: function () {
            const custom = (this.options as { custom?: { hint?: string } }).custom;
            return custom?.hint
              ? `<b>${custom.hint}</b>`
              : `<b>${this.y}</b>`;
          },
        };
      }
    }

    return customOptions
      ? Highcharts.merge(baseOptions, customOptions)
      : baseOptions;
  }, [
    type,
    height,
    isPieOrDonut,
    showLegend,
    hasMultiSeries,
    title,
    data,
    series,
    categories,
    centerValue,
    centerLabel,
    yAxisTitle,
    customOptions,
  ]);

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
        <p className="text-sm text-secondary-500 dark:text-secondary-400 py-8 text-center">
          {emptyMessage}
        </p>
      ) : (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </Card>
  );
};

Chart.displayName = 'Chart';
export default Chart;
