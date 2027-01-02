import { useEffect } from 'react';
import { AppState, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { TelemetryProvider } from '@foundry/telemetry';
import { APP_EVENTS } from '../src/events.ts';
import { noteVisit } from '../src/services/nudger.ts';
import { current } from '../src/state/store.ts';
import { useColors, useReducedMotion } from '../src/ui/tokens.ts';

const SHEET = { presentation: 'modal' } as const;

export default function Layout() {
  const colors = useColors();
  const scheme = useColorScheme();
  const still = useReducedMotion();
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.paper).catch(() => undefined);
  }, [colors]);
  useEffect(() => {
    // A log that could not be opened is not empty: leave the reminder as it is.
    const note = () => {
      const { ledger, unreadable } = current();
      if (!unreadable) noteVisit(ledger);
    };
    note();
    const front = AppState.addEventListener('change', (state) => {
      if (state === 'active') note();
    });
    return () => front.remove();
  }, []);
  return (
    <TelemetryProvider events={APP_EVENTS}>
      <Stack
        screenOptions={{
          animation: still ? 'none' : 'default',
          contentStyle: { backgroundColor: colors.paper },
          headerStyle: { backgroundColor: colors.paper },
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          headerBackButtonDisplayMode: 'minimal',
          statusBarStyle: scheme === 'dark' ? 'light' : 'dark',
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Today' }} />
        <Stack.Screen name="log" options={{ ...SHEET, title: 'Log discard' }} />
        <Stack.Screen name="week" options={{ title: 'Week' }} />
        <Stack.Screen name="items" options={{ title: 'Items' }} />
        <Stack.Screen name="item" options={{ ...SHEET, title: 'Item' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
      </Stack>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
    </TelemetryProvider>
  );
}
