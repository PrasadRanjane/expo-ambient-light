import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface LightInfoProps {
  illuminance: number;
  environment: string;
  recommendation: string;
  autoBrightness: boolean;
}

const VERY_DARK = 10;
const DARK = 50;
const MEDIUM = 500;
const BRIGHT = 2000;

export const LightInfo: React.FC<LightInfoProps> = ({
  illuminance,
  environment,
  recommendation,
  autoBrightness,
}) => {
  const getEnvironmentIcon = () => {
    if (illuminance >= BRIGHT) return 'wb-sunny';
    if (illuminance >= MEDIUM) return 'light-mode';
    if (illuminance >= DARK) return 'home';
    return 'dark-mode';
  };

  const getEnvironmentColor = () => {
    if (illuminance >= BRIGHT) return Colors.environmentOutdoor;
    if (illuminance >= MEDIUM) return Colors.environmentIndoor;
    return Colors.environmentDark;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Light Information</Text>
      
      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="wb-sunny" size={24} color={Colors.primary} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Illuminance</Text>
            <Text style={styles.value}>{illuminance.toFixed(0)} lux</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name={getEnvironmentIcon() as any} size={24} color={getEnvironmentColor()} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Environment</Text>
            <Text style={[styles.value, { color: getEnvironmentColor() }]}>{environment}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="lightbulb" size={24} color={Colors.info} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Recommendation</Text>
            <Text style={styles.recommendation}>{recommendation}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons 
            name={autoBrightness ? "brightness-auto" : "brightness-6"} 
            size={24} 
            color={autoBrightness ? Colors.success : Colors.textSecondary} 
          />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Auto Brightness</Text>
            <Text style={[styles.value, { color: autoBrightness ? Colors.success : Colors.textSecondary }]}>
              {autoBrightness ? 'Enabled' : 'Disabled'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.infoBox}>
        <MaterialIcons name="info" size={20} color={Colors.info} />
        <Text style={styles.infoText}>
          Light levels: Very Dark (&lt;10 lux), Dark (10-50 lux), Medium (50-500 lux), Bright (500-2000 lux), Very Bright (&gt;2000 lux)
        </Text>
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowContent: {
    flex: 1,
    marginLeft: 12,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  value: {
    fontSize: 18,
    color: Colors.text,
    fontWeight: '700',
  },
  recommendation: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 4,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.info,
    marginTop: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 12,
    lineHeight: 18,
  },
});
