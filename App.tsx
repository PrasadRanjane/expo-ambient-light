import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LightSensor } from 'expo-sensors';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LightVisualizer } from './components/LightVisualizer';
import { LightInfo } from './components/LightInfo';
import { LightChart } from './components/LightChart';
import { Colors } from './constants/Colors';

const UPDATE_INTERVAL = 100;
const MAX_HISTORY = 60;

const VERY_DARK = 10;
const DARK = 50;
const MEDIUM = 500;
const BRIGHT = 2000;

export default function App() {
  const [illuminance, setIlluminance] = useState<number>(0);
  const [lightHistory, setLightHistory] = useState<number[]>([]);
  const [isAvailable, setIsAvailable] = useState<boolean>(false);
  const [isMonitoring, setIsMonitoring] = useState<boolean>(false);
  const subscriptionRef = useRef<any>(null);

  useEffect(() => {
    checkAvailability();
    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.remove();
      }
    };
  }, []);

  const checkAvailability = async () => {
    try {
      const available = await LightSensor.isAvailableAsync();
      setIsAvailable(available);
      
      if (!available) {
        Alert.alert(
          'Light Sensor Not Available',
          Platform.OS === 'android'
            ? 'This device may not have an ambient light sensor. Please test on a device with light sensor support.'
            : 'Light sensor is only available on Android devices. iOS devices do not expose ambient light sensor data.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Light sensor availability check error:', error);
      setIsAvailable(false);
    }
  };

  const startMonitoring = () => {
    if (!isAvailable) {
      Alert.alert(
        'Sensor Not Available',
        'Light sensor is not available on this device.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      LightSensor.setUpdateInterval(UPDATE_INTERVAL);
      
      subscriptionRef.current = LightSensor.addListener((data) => {
        const lux = data.illuminance || 0;
        setIlluminance(lux);
        setLightHistory((prev) => [...prev.slice(-MAX_HISTORY), lux]);
      });
      
      setIsMonitoring(true);
    } catch (error) {
      console.error('Light sensor start error:', error);
      Alert.alert(
        'Error',
        'Failed to start light sensor monitoring.',
        [{ text: 'OK' }]
      );
    }
  };

  const stopMonitoring = () => {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
    setIsMonitoring(false);
  };

  const resetHistory = () => {
    setLightHistory([]);
    setIlluminance(0);
  };

  const getEnvironment = (): string => {
    if (illuminance >= BRIGHT) return 'Outdoor (Sunny)';
    if (illuminance >= MEDIUM) return 'Indoor (Well Lit)';
    if (illuminance >= DARK) return 'Indoor (Dim)';
    if (illuminance >= VERY_DARK) return 'Dark Room';
    return 'Very Dark';
  };

  const getRecommendation = (): string => {
    if (illuminance >= BRIGHT) {
      return 'Bright environment. Consider reducing screen brightness to save battery.';
    }
    if (illuminance >= MEDIUM) {
      return 'Well-lit environment. Screen brightness is optimal.';
    }
    if (illuminance >= DARK) {
      return 'Dim environment. Consider increasing screen brightness for better visibility.';
    }
    if (illuminance >= VERY_DARK) {
      return 'Dark environment. Enable dark mode and increase brightness for comfort.';
    }
    return 'Very dark environment. Use dark mode and low brightness to reduce eye strain.';
  };

  const getAutoBrightnessRecommendation = (): boolean => {
    return illuminance < MEDIUM;
  };

  if (!isAvailable && Platform.OS !== 'android') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.errorContainer}>
          <MaterialIcons name="error-outline" size={64} color={Colors.error} />
          <Text style={styles.errorTitle}>Light Sensor Not Available</Text>
          <Text style={styles.errorText}>
            The ambient light sensor is only available on Android devices.{'\n\n'}
            iOS devices do not expose ambient light sensor data through the public API.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <MaterialIcons name="wb-sunny" size={32} color={Colors.primary} />
          <Text style={styles.title}>Ambient Light Sensor</Text>
          <Text style={styles.subtitle}>Monitor ambient light levels</Text>
        </View>

        {!isAvailable && (
          <View style={styles.warningBox}>
            <MaterialIcons name="warning" size={24} color={Colors.warning} />
            <Text style={styles.warningText}>
              Light sensor may not be available on this device. Try on a physical Android device.
            </Text>
          </View>
        )}

        <LightVisualizer illuminance={illuminance} />

        <LightInfo
          illuminance={illuminance}
          environment={getEnvironment()}
          recommendation={getRecommendation()}
          autoBrightness={getAutoBrightnessRecommendation()}
        />

        <LightChart history={lightHistory} />

        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={[
              styles.controlButton,
              isMonitoring ? styles.stopButton : styles.startButton,
            ]}
            onPress={isMonitoring ? stopMonitoring : startMonitoring}
          >
            <MaterialIcons
              name={isMonitoring ? 'pause' : 'play-arrow'}
              size={24}
              color={Colors.text}
            />
            <Text style={styles.controlButtonText}>
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.resetButton]}
            onPress={resetHistory}
          >
            <MaterialIcons name="refresh" size={24} color={Colors.text} />
            <Text style={styles.controlButtonText}>Reset History</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <MaterialIcons name="info" size={20} color={Colors.info} />
          <Text style={styles.infoText}>
            <Text style={styles.infoBold}>Note:</Text> Light sensor is only available on Android devices. 
            The sensor measures ambient light in lux (illuminance). Typical values: 
            Very Dark (&lt;10 lux), Dark (10-50 lux), Medium (50-500 lux), 
            Bright (500-2000 lux), Very Bright (&gt;2000 lux).
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.warning,
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    marginLeft: 12,
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  controlsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  controlButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  startButton: {
    backgroundColor: Colors.success,
  },
  stopButton: {
    backgroundColor: Colors.error,
  },
  resetButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.info,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 12,
    lineHeight: 18,
  },
  infoBold: {
    fontWeight: '700',
    color: Colors.text,
  },
});
