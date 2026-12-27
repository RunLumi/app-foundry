import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TelemetryProvider } from '@foundry/telemetry';
import { AppStateProvider } from '../src/state/AppState';
import { fonts, useScaleTheme } from '../src/ui/theme';
import { s as t } from '../src/i18n';

export default function RootLayout() {
  return (
    <TelemetryProvider>
      <Shell />
    </TelemetryProvider>
  );
}

function Shell() {
  const { p, dark } = useScaleTheme();
  return (
    <AppStateProvider>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: p.canvas },
          headerTintColor: p.accent,
          headerTitleStyle: { color: p.ink, fontFamily: fonts.display, fontWeight: '700' },
          contentStyle: { backgroundColor: p.canvas },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false, title: t.yourAnimals }} />
        <Stack.Screen name="animal/[id]" options={{ title: '' }} />
        <Stack.Screen name="animal-form" options={{ title: t.titleAnimal, presentation: 'modal' }} />
        <Stack.Screen name="event-form" options={{ title: t.titleLogEntry, presentation: 'modal' }} />
        <Stack.Screen name="pro" options={{ title: 'ScaleRota Pro', presentation: 'modal' }} />
        <Stack.Screen name="settings" options={{ title: t.titleSettings }} />
      </Stack>
      <StatusBar style={dark ? 'light' : 'dark'} />
    </AppStateProvider>
  );
}
