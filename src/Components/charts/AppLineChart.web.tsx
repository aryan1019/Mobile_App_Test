/**
 * AppLineChart — Web implementation
 *
 * This file is loaded by Vite when building for the web.
 * It uses 'recharts' which is a pure React + SVG charting library
 * with zero native dependencies.
 *
 * Resolved via Vite's extension priority: .web.tsx > .tsx
 */

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Area,
} from 'recharts';
import type { AppLineChartProps } from './types';

/**
 * Transform react-native-chart-kit data format → recharts format
 *
 * Input:  { labels: ['Jan','Feb'], datasets: [{ data: [20, 45] }] }
 * Output: [{ name: 'Jan', value: 20 }, { name: 'Feb', value: 45 }]
 */
function transformData(data: AppLineChartProps['data']) {
  return data.labels.map((label, index) => ({
    name: label,
    value: data.datasets[0]?.data[index] ?? 0,
  }));
}

/** Custom tooltip styled to match the dark dashboard theme */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid rgba(99, 102, 241, 0.4)',
        borderRadius: 8,
        padding: '8px 12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      }}
    >
      <p style={{ color: '#94a3b8', fontSize: 11, margin: 0 }}>{label}</p>
      <p style={{ color: '#f8fafc', fontSize: 14, fontWeight: 600, margin: '4px 0 0' }}>
        {payload[0].value}
      </p>
    </div>
  );
};

export const AppLineChart: React.FC<AppLineChartProps> = ({
  data,
  height,
  chartConfig,
  bezier = false,
}) => {
  const rechartsData = useMemo(() => transformData(data), [data]);

  // Extract colors from chart config
  const lineColor = data.datasets[0]?.color?.() ?? chartConfig.color(1);
  const labelColor = chartConfig.labelColor(1);
  const bgColor = chartConfig.backgroundGradientFrom;
  const dotStroke = chartConfig.propsForDots?.stroke ?? lineColor;
  const dotRadius = Number(chartConfig.propsForDots?.r ?? 4);

  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor: bgColor,
        borderRadius: 8,
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={rechartsData}
          margin={{ top: 10, right: 20, left: -10, bottom: 5 }}
        >
          {/* Gradient fill under the line */}
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lineColor} stopOpacity={0.3} />
              <stop offset="95%" stopColor={lineColor} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255, 255, 255, 0.06)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: labelColor, fontSize: 12 }}
            axisLine={{ stroke: 'rgba(255, 255, 255, 0.08)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: labelColor, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />

          {/* Area fill under the line for depth */}
          <Area
            type={bezier ? 'monotone' : 'linear'}
            dataKey="value"
            stroke="none"
            fill="url(#lineGradient)"
          />

          {/* Main line */}
          <Line
            type={bezier ? 'monotone' : 'linear'}
            dataKey="value"
            stroke={lineColor}
            strokeWidth={chartConfig.strokeWidth ?? 3}
            dot={{
              r: dotRadius,
              fill: bgColor,
              stroke: dotStroke,
              strokeWidth: Number(chartConfig.propsForDots?.strokeWidth ?? 2),
            }}
            activeDot={{
              r: dotRadius + 2,
              fill: lineColor,
              stroke: '#fff',
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
