import { default as React } from '../../../../node_modules/react';
import { default as Highcharts } from 'highcharts';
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
export declare const Chart: React.FC<ChartProps>;
export default Chart;
