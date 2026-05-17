/**
 * AppLineChart — Native (Android / iOS) implementation
 *
 * This file is loaded by Metro when building for Android or iOS.
 * It uses react-native-chart-kit which requires react-native-svg native bindings.
 *
 * Resolved via Metro's platform extension: .native.tsx
 */

import React from 'react';
import { LineChart } from 'react-native-chart-kit';
import type { AppLineChartProps } from './types';

export const AppLineChart: React.FC<AppLineChartProps> = ({
  data,
  width,
  height,
  chartConfig,
  bezier = false,
  style,
}) => {
  return (
    <LineChart
      data={data}
      width={width}
      height={height}
      chartConfig={chartConfig}
      bezier={bezier}
      style={style}
    />
  );
};
