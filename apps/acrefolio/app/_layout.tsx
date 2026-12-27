import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TelemetryProvider } from '@foundry/telemetry';
import { AppStateProvider } from '../src/state/AppState';
import { s as t } from '../src/i18n';
import { fonts, useAcreTheme } from '../src/ui/theme';

export default function RootLayout() {
  const { p, dark } = useAcreTheme();
  return (
    <TelemetryProvider>
    <AppStateProvider>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: p.canvas },
          headerTintColor: p.accent,
          headerTitleStyle: { color: p.ink, fontFamily: fonts.serif, fontWeight: '700' },
          contentStyle: { backgroundColor: p.canvas },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false, title: t.titleSystems }} />
        <Stack.Screen name="system/[id]" options={{ title: '' }} />
        <Stack.Screen name="system-form" options={{ title: t.titleSystem, presentation: 'modal' }} />
        <Stack.Screen name="service-form" options={{ title: t.titleService, presentation: 'modal' }} />
        <Stack.Screen name="pro" options={{ title: 'Acrefolio Pro', presentation: 'modal' }} />
        <Stack.Screen name="settings" options={{ title: t.titleSettings }} />
      </Stack>
      <StatusBar style={dark ? 'light' : 'dark'} />
    </AppStateProvider>
    </TelemetryProvider>
  );
}
