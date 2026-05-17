import React, { useCallback, useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions, Dimensions, Platform } from 'react-native';
import { AppLineChart } from './charts/AppLineChart';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight,
  DollarSign
} from 'lucide-react-native';
import { Colors } from '../constants/Colors';

// ─── KPI Card ────────────────────────────────────────────────────────────────
const Card = ({ title, value, change, isPositive, icon: Icon, color }: any) => {
  return (
    <View style={styles.cardInner}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
          <Icon color={color} size={20} />
        </View>
        <View style={[styles.badge, { backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }]}>
          {isPositive ? <ArrowUpRight size={14} color={Colors.secondary} /> : <ArrowDownRight size={14} color={Colors.danger} />}
          <Text style={[styles.badgeText, { color: isPositive ? Colors.secondary : Colors.danger }]}>{change}%</Text>
        </View>
      </View>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
  );
};

// ─── Custom Horizontal Bar Chart for "Sales by Category" ─────────────────────
const categoryItems = [
  { label: 'Electronics', value: 40, color: '#6366f1' },
  { label: 'Clothing',    value: 60, color: '#10b981' },
  { label: 'Home',        value: 45, color: '#f59e0b' },
  { label: 'Beauty',      value: 30, color: '#ec4899' },
  { label: 'Food',        value: 80, color: '#3b82f6' },
];
const maxCategoryValue = Math.max(...categoryItems.map(c => c.value));

const CategoryChart = () => (
  <View style={catStyles.container}>
    {categoryItems.map((item, i) => (
      <View key={i} style={catStyles.row}>
        <Text style={catStyles.label}>{item.label}</Text>
        <View style={catStyles.barTrack}>
          <View
            style={[
              catStyles.barFill,
              {
                width: `${(item.value / maxCategoryValue) * 100}%` as any,
                backgroundColor: item.color,
              },
            ]}
          />
        </View>
        <Text style={[catStyles.value, { color: item.color }]}>{item.value}%</Text>
      </View>
    ))}
  </View>
);

const catStyles = StyleSheet.create({
  container: {
    marginTop: 4,
    gap: 14,
  } as any,
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    width: 80,
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  barTrack: {
    flex: 1,
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 6,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  value: {
    width: 34,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
  },
});

// ─── Debounced width hook ─────────────────────────────────────────────────────
// useWindowDimensions fires on EVERY pixel of a browser resize.
// We debounce it so components only re-render once the user stops dragging,
// which prevents mid-resize crashes in the SVG chart.
function useDebouncedWidth(delayMs = 150) {
  const { width: liveWidth } = useWindowDimensions();
  const fallback = Dimensions.get('window').width || 375;
  const [stableWidth, setStableWidth] = useState(liveWidth || fallback);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const w = liveWidth || fallback;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStableWidth(w), delayMs);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [liveWidth]);

  return stableWidth;
}

// ─── Card data ────────────────────────────────────────────────────────────────
const cardData = [
  { title: 'Revenue',   value: '$45k', change: '12.5', isPositive: true,  icon: DollarSign,  color: Colors.primary },
  { title: 'Orders',    value: '356',  change: '8.2',  isPositive: true,  icon: ShoppingBag, color: Colors.secondary },
  { title: 'Customers', value: '1.2k', change: '3.1',  isPositive: false, icon: Users,       color: '#f59e0b' },
  { title: 'Products',  value: '84',   change: '0.0',  isPositive: true,  icon: Package,     color: Colors.primary },
  { title: 'Conv.',     value: '3.2%', change: '2.4',  isPositive: true,  icon: TrendingUp,  color: Colors.secondary },
];

// ─── Dashboard ────────────────────────────────────────────────────────────────
const CONTENT_PADDING = 15;

export const Dashboard = () => {
  const width = useDebouncedWidth(120);
  const isMobile  = width < 768;
  const isTablet   = width >= 768 && width < 1024;
  const isDesktop  = width >= 1024;

  // Measure the actual content area via onLayout — this is the ONLY reliable
  // way to know how wide we are, since we don't know the sidebar width exactly.
  const [measuredWidth, setMeasuredWidth] = useState(0);
  const onLayout = useCallback((e: any) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setMeasuredWidth(w);
  }, []);

  // Available width: prefer measured, fall back to estimated
  const availableWidth = measuredWidth > 0
    ? measuredWidth - CONTENT_PADDING * 2
    : width - (isDesktop ? 240 : isTablet ? 70 : 0) - CONTENT_PADDING * 2;

  // Cards: 5 cols desktop, 3 cols tablet, 2 cols mobile
  const numColumns = isMobile ? 2 : isTablet ? 3 : 5;
  const GAP = 10;
  // Subtracting 1px ensures subpixel calculations in the browser don't force a flex wrap
  const cardWidth = Math.floor(Math.max(80, (availableWidth - GAP * (numColumns - 1)) / numColumns)) - 1;

  // Chart width: use the full available width minus the wrapper padding (15px each side)
  const WRAPPER_PADDING = 15;
  const lineChartWidth = Math.max(100, isMobile
    ? availableWidth - WRAPPER_PADDING * 2
    : (availableWidth - GAP) / 2 - WRAPPER_PADDING * 2);

  const salesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [20, 45, 28, 80, 99, 43],
      color: () => Colors.primary,
      strokeWidth: 3,
    }],
  };

  const chartConfig = {
    backgroundGradientFrom: Colors.card,
    backgroundGradientTo: Colors.card,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: () => Colors.textMuted,
    strokeWidth: 2,
    barPercentage: 0.6,
    useShadowColorFromDataset: false,
    decimalPlaces: 0,
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: Colors.primary,
    },
  };

  return (
    <View style={styles.outerWrap} onLayout={onLayout}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back, Alex!</Text>
          <Text style={styles.subtitle}>Here's what's happening with your store today.</Text>
        </View>

        {/* KPI Cards — 5 cols desktop, 3 cols tablet, 2 cols mobile */}
        <View style={[styles.grid, { gap: GAP }]}>
          {cardData.map((card, i) => (
            <View
              key={i}
              style={[
                styles.card,
                { width: cardWidth },
              ]}
            >
              <Card {...card} />
            </View>
          ))}
        </View>

        {/* Charts */}
        <View style={[styles.chartsContainer, (isDesktop || isTablet) && styles.chartsRow]}>
          {/* Revenue Growth — Line Chart */}
          <View style={[styles.chartWrapper, (isDesktop || isTablet) && { flex: 1 }]}>
            <Text style={styles.chartTitle}>Revenue Growth</Text>
            <View style={styles.chartClip}>
              <AppLineChart
                data={salesData}
                width={lineChartWidth}
                height={180}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            </View>
          </View>

          {/* Sales by Category — Custom horizontal bar chart */}
          <View style={[styles.chartWrapper, (isDesktop || isTablet) && { flex: 1 }]}>
            <Text style={styles.chartTitle}>Sales by Category</Text>
            <CategoryChart />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerWrap: {
    flex: 1,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: CONTENT_PADDING,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  card: {
    // width set dynamically
  },
  cardInner: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    ...(Platform.OS === 'web' ? { 
      boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.2)' 
    } : {
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
    }) as any,
    height: 100,
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    marginLeft: 1,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  cardTitle: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  chartsContainer: {
    marginTop: 5,
  },
  chartsRow: {
    flexDirection: 'row',
    gap: 10,
  } as any,
  chartWrapper: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  chartClip: {
    overflow: 'hidden',
    borderRadius: 8,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  chart: {
    marginVertical: 5,
    borderRadius: 8,
    marginLeft: -15,
  },
});
