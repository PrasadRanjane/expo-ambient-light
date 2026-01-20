# Expo Ambient Light Sensor - Light Level Detection

A professional React Native app demonstrating ambient light sensor measurement using `expo-sensors`. Monitor ambient light levels, detect environment conditions, and get recommendations for optimal screen brightness and dark mode.

## Features

- ✅ **Ambient Light Detection** - Real-time illuminance readings in lux
- ✅ **Environment Detection** - Identify indoor/outdoor conditions
- ✅ **Auto-Brightness Recommendations** - Suggestions for optimal screen brightness
- ✅ **Dark Mode Suggestions** - Recommendations based on light levels
- ✅ **Light History** - Track light levels over time with visual chart
- ✅ **Visual Feedback** - Animated light level visualizer
- ✅ **Modern UI** - Beautiful dark theme with smooth animations

## Installation

```bash
npx expo install expo-sensors @expo/vector-icons
```

## Usage

### Basic Light Sensor Reading

```tsx
import { LightSensor } from 'expo-sensors';

const available = await LightSensor.isAvailableAsync();
if (available) {
  LightSensor.setUpdateInterval(100);
  
  const subscription = LightSensor.addListener((data) => {
    console.log('Illuminance:', data.illuminance);
  });
  
  subscription.remove();
}
```

### Check Availability

```tsx
const isAvailable = await LightSensor.isAvailableAsync();
```

### Set Update Interval

```tsx
LightSensor.setUpdateInterval(100);
```

### Listen to Light Changes

```tsx
const subscription = LightSensor.addListener((lightData) => {
  const { illuminance } = lightData;
  console.log('Illuminance:', illuminance);
});

subscription.remove();
```

## API Reference

### Methods

- `isAvailableAsync()` - Check if light sensor is available
- `setUpdateInterval(ms)` - Set update interval in milliseconds
- `addListener(callback)` - Listen to light level changes
- `removeAllListeners()` - Remove all listeners

### Data Structure

```typescript
interface LightSensorData {
  illuminance: number;  // Light level in lux
}
```

## Components

### LightVisualizer

Animated visual representation of current light level.

```tsx
<LightVisualizer illuminance={illuminance} />
```

### LightInfo

Display light information, environment, and recommendations.

```tsx
<LightInfo
  illuminance={illuminance}
  environment={environment}
  recommendation={recommendation}
  autoBrightness={autoBrightness}
/>
```

### LightChart

Visualize light level history over time.

```tsx
<LightChart history={lightHistory} />
```

## Light Level Categories

- **Very Dark** (< 10 lux) - Very dark room, night time
- **Dark** (10-50 lux) - Dim indoor lighting
- **Medium** (50-500 lux) - Normal indoor lighting
- **Bright** (500-2000 lux) - Well-lit indoor or cloudy outdoor
- **Very Bright** (> 2000 lux) - Bright outdoor, direct sunlight

## Environment Detection

Based on illuminance levels:
- **Very Dark** - Very dark environment
- **Dark Room** - Dark indoor space
- **Indoor (Dim)** - Dimly lit indoor area
- **Indoor (Well Lit)** - Well-lit indoor space
- **Outdoor (Sunny)** - Bright outdoor environment

## Platform Considerations

### Android
- ✅ Light sensor is available on Android devices
- ✅ Works on devices with ambient light sensor
- ⚠️ Some devices may not have a light sensor
- ⚠️ Requires physical device (emulator doesn't support sensors)

### iOS
- ❌ Light sensor is **NOT available** on iOS
- ❌ iOS does not expose ambient light sensor data through public API
- App will show a message indicating iOS limitation

### Web
- ❌ Light sensor API is not available on web
- App will show availability warning

## Use Cases

- **Reading Apps** - Adjust brightness based on ambient light
- **Adaptive UI** - Change UI theme based on light levels
- **Accessibility** - Help users optimize screen settings
- **Smart Home** - Control lighting based on ambient conditions
- **Photography Apps** - Determine optimal camera settings
- **Health Apps** - Monitor environmental light exposure

## Configuration

No special configuration needed. The light sensor works out of the box on Android devices.

## Try It

[Open in Expo Snack](https://snack.expo.dev/@prasadranjane/expo-ambient-light)

**Note**: Light sensor only works on Android devices. Test on a physical Android device for full functionality.

## License

MIT
