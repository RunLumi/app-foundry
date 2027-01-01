import { useEffect } from 'react';
import { AppState, useColorScheme } from 'react-native';
import { Stack, router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TelemetryProvider } from '@foundry/telemetry';
import { demoRoute, demoState } from '../src/demo';
import { t } from '../src/i18n';
import { visited, replan } from '../src/bell';
import { flush, load } from '../src/store';
import { useInk } from '../src/theme';

export default function RootLayout() {
  const ink = useInk();
  const isDark = useColorScheme() === 'dark';

  useEffect(() => {
    void load((empty) => demoState(empty, Date.now())).then(() => {
      const path = demoRoute();
      if (path) setTimeout(() => router.push(path as Href), 1200);
      void visited();
    });
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') void visited();
      else { flush(); replan(); }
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
        <Stack.Screen name="index" options={{ title: t.countersTitle, headerLargeTitle: true }} />
        <Stack.Screen name="count/[id]" options={{ headerShown: false, gestureEnabled: true }} />
        <Stack.Screen name="edit" options={{ presentation: 'modal', title: t.editTitle }} />
        <Stack.Screen name="history/[id]" options={{ title: t.history }} />
        <Stack.Screen name="settings" options={{ title: t.settingsTitle }} />
      </Stack>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </TelemetryProvider>
  );
}
