/**
 * Shared chart prop types used by both web (recharts) and native (react-native-chart-kit).
 *
 * Dashboard & other screens import `AppLineChart` (no file extension).
 * The bundler resolves:
 *   - Vite  (web)    → AppLineChart.web.tsx   (recharts)
 *   - Metro (native) → AppLineChart.native.tsx (react-native-chart-kit)
 */

export interface ChartDataset {
  data: number[];
  color?: (opacity?: number) => string;
  strokeWidth?: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartConfig {
  backgroundGradientFrom: string;
  backgroundGradientTo: string;
  color: (opacity?: number) => string;
  labelColor: (opacity?: number) => string;
  strokeWidth?: number;
  barPercentage?: number;
  useShadowColorFromDataset?: boolean;
  decimalPlaces?: number;
  propsForDots?: {
    r: string;
    strokeWidth: string;
    stroke: string;
  };
}

export interface AppLineChartProps {
  /** Chart data — same shape as react-native-chart-kit expects */
  data: ChartData;
  /** Chart width in pixels (used on native; web uses ResponsiveContainer) */
  width: number;
  /** Chart height in pixels */
  height: number;
  /** Chart visual configuration */
  chartConfig: ChartConfig;
  /** Whether to use bezier curve interpolation */
  bezier?: boolean;
  /** Additional styles */
  style?: any;
}
