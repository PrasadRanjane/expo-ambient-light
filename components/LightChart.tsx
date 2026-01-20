import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../constants/Colors';

interface LightChartProps {
  history: number[];
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - 64;
const CHART_HEIGHT = 200;
const MAX_LUX = 10000;

export const LightChart: React.FC<LightChartProps> = ({ history }) => {
  if (history.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Light History</Text>
        <View style={styles.emptyChart}>
          <Text style={styles.emptyText}>No data yet. Start monitoring to see light level history.</Text>
        </View>
      </View>
    );
  }

  const maxValue = Math.max(...history, MAX_LUX);
  const minValue = Math.min(...history, 0);
  const range = maxValue - minValue || 1;

  const getBarHeight = (value: number) => {
    return (value / maxValue) * (CHART_HEIGHT - 40);
  };

  const getBarColor = (value: number) => {
    if (value >= 2000) return Colors.lightBright;
    if (value >= 500) return Colors.lightMedium;
    if (value >= 50) return Colors.lightLow;
    if (value >= 10) return Colors.lightVeryLow;
    return Colors.lightDark;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Light History</Text>
      <View style={styles.chartContainer}>
        <View style={styles.chart}>
          {history.map((value, index) => {
            const height = getBarHeight(value);
            const barWidth = CHART_WIDTH / Math.min(history.length, 30);
            
            return (
              <View
                key={index}
                style={[
                  styles.bar,
                  {
                    width: barWidth - 2,
                    height: Math.max(height, 2),
                    backgroundColor: getBarColor(value),
                    marginLeft: index === 0 ? 0 : 2,
                  },
                ]}
              />
            );
          })}
        </View>
        <View style={styles.axisLabels}>
          <Text style={styles.axisLabel}>0</Text>
          <Text style={styles.axisLabel}>{Math.round(maxValue / 2)}</Text>
          <Text style={styles.axisLabel}>{Math.round(maxValue)}</Text>
        </View>
        <Text style={styles.axisTitle}>Lux</Text>
      </View>
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Min</Text>
          <Text style={styles.statValue}>{Math.round(minValue)}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Max</Text>
          <Text style={styles.statValue}>{Math.round(maxValue)}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Avg</Text>
          <Text style={styles.statValue}>
            {Math.round(history.reduce((a, b) => a + b, 0) / history.length)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  chartContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_HEIGHT,
    marginBottom: 8,
  },
  bar: {
    borderRadius: 2,
  },
  axisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  axisLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  axisTitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    fontWeight: '600',
  },
  emptyChart: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 40,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    height: CHART_HEIGHT,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
});
