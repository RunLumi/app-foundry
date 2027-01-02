import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TelemetryProvider } from '@foundry/telemetry';
import { AppStateProvider } from '../src/state/AppState';
import { t } from '../src/i18n';
import { fonts, useDryTheme } from '../src/ui/theme';

export default function RootLayout() {
  const { p, dark } = useDryTheme();
  return (
    <TelemetryProvider>
    <AppStateProvider>
      <Stack
        screenOptions={{
          statusBarStyle: dark ? 'light' : 'dark',
          headerShadowVisible: false,
          headerStyle: { backgroundColor: p.canvas },
          headerTintColor: p.accent,
          headerTitleStyle: { color: p.ink, fontFamily: fonts.display, fontWeight: '700' },
          contentStyle: { backgroundColor: p.canvas },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false, title: t.titleJobs }} />
        <Stack.Screen name="job/[id]" options={{ title: '' }} />
        <Stack.Screen name="point/[id]" options={{ title: t.titlePoint }} />
        <Stack.Screen name="job-form" options={{ title: t.titleJob, presentation: 'modal' }} />
        <Stack.Screen name="room-form" options={{ title: t.titleRoom, presentation: 'modal' }} />
        <Stack.Screen name="point-form" options={{ title: t.titlePoint, presentation: 'modal' }} />
        <Stack.Screen name="readings" options={{ title: t.titleReadings, presentation: 'modal' }} />
        <Stack.Screen name="reading-form" options={{ title: t.titleReading, presentation: 'modal' }} />
        <Stack.Screen name="equipment-form" options={{ title: t.titleEquipment, presentation: 'modal' }} />
        <Stack.Screen name="settings" options={{ title: t.titleSettings }} />
      </Stack>
      <StatusBar style={dark ? 'light' : 'dark'} />
    </AppStateProvider>
    </TelemetryProvider>
  );
}
