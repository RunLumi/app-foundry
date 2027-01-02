import { useEffect } from 'react';
import { AppState, useColorScheme } from 'react-native';
import { Stack, router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TelemetryProvider } from '@foundry/telemetry';
import { demoRoute, demoState } from '../src/demo';
import { t } from '../src/i18n';
import { flush, load } from '../src/store';
import { useInk } from '../src/theme';

export default function RootLayout() {
  const ink = useInk();
  const isDark = useColorScheme() === 'dark';

  useEffect(() => {
    void load((empty) => demoState(empty, Date.now())).then(() => {
      const path = demoRoute();
      if (path) setTimeout(() => router.push(path as Href), 1200);
    });
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') flush();
    });
    return () => sub.remove();
  }, []);

  return (
    <TelemetryProvider>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: ink.ground },
          headerTintColor: ink.ink,
          headerTitleStyle: { color: ink.ink, fontWeight: '700' },
          contentStyle: { backgroundColor: ink.ground },
        }}
      >
        <Stack.Screen name="index" options={{ title: t.calcTitle }} />
        <Stack.Screen name="schedule" options={{ title: t.scheduleTitle }} />
        <Stack.Screen name="save" options={{ presentation: 'modal', title: t.saveTitle }} />
        <Stack.Screen name="loans" options={{ title: t.savedLoans }} />
        <Stack.Screen name="compare" options={{ title: t.compareTitle }} />
        <Stack.Screen name="settings" options={{ title: t.settingsTitle }} />
      </Stack>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </TelemetryProvider>
  );
}
