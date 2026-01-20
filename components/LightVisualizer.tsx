import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface LightVisualizerProps {
  illuminance: number;
}

const MIN_LUX = 0;
const MAX_LUX = 10000;
const VERY_DARK = 10;
const DARK = 50;
const MEDIUM = 500;
const BRIGHT = 2000;

export const LightVisualizer: React.FC<LightVisualizerProps> = ({ illuminance }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const normalizedLux = Math.min(Math.max(illuminance, MIN_LUX), MAX_LUX) / MAX_LUX;
    const scale = 0.6 + normalizedLux * 0.4;

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: scale,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, [illuminance, scaleAnim, pulseAnim, glowAnim]);

  const getLightColor = () => {
    if (illuminance >= BRIGHT) return Colors.lightBright;
    if (illuminance >= MEDIUM) return Colors.lightMedium;
    if (illuminance >= DARK) return Colors.lightLow;
    if (illuminance >= VERY_DARK) return Colors.lightVeryLow;
    return Colors.lightDark;
  };

  const getLightLabel = () => {
    if (illuminance >= BRIGHT) return 'Very Bright';
    if (illuminance >= MEDIUM) return 'Bright';
    if (illuminance >= DARK) return 'Medium';
    if (illuminance >= VERY_DARK) return 'Dark';
    return 'Very Dark';
  };

  const getIcon = () => {
    if (illuminance >= BRIGHT) return 'wb-sunny';
    if (illuminance >= MEDIUM) return 'light-mode';
    if (illuminance >= DARK) return 'brightness-medium';
    if (illuminance >= VERY_DARK) return 'brightness-low';
    return 'brightness-2';
  };

  const opacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.5],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Ambient Light Level</Text>
      <View style={styles.visualizerContainer}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              opacity,
              backgroundColor: getLightColor(),
              transform: [{ scale: scaleAnim }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.glowRing,
            {
              opacity: glowOpacity,
              backgroundColor: getLightColor(),
              transform: [{ scale: scaleAnim }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.lightCircle,
            {
              backgroundColor: getLightColor(),
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <MaterialIcons name={getIcon() as any} size={70} color={Colors.background} />
        </Animated.View>
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.luxValue, { color: getLightColor() }]}>
          {illuminance.toFixed(0)}
        </Text>
        <Text style={styles.luxUnit}>lux</Text>
        <Text style={[styles.lightLabel, { color: getLightColor() }]}>
          {getLightLabel()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
    fontWeight: '500',
  },
  visualizerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 220,
    height: 220,
    position: 'relative',
  },
  pulseRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
  },
  glowRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  lightCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  luxValue: {
    fontSize: 48,
    fontWeight: '800',
    marginBottom: 4,
  },
  luxUnit: {
    fontSize: 18,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: 8,
  },
  lightLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
