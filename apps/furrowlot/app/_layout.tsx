import { useEffect } from 'react';
import { AppState } from 'react-native';
import { Stack, router, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { TelemetryProvider } from '@foundry/telemetry';
import { applyDemo } from '../src/demo.ts';
import { useDemoRoute } from '../src/demoRoute.ts';
import { arrived } from '../src/nav.ts';
import { clearDelivered, refreshNudge } from '../src/services/nudges.ts';
import { load } from '../src/store.ts';
import { setBackdrop } from '../src/ui/backdrop.ts';
import { ledgerTitle, usePaint } from '../src/ui/theme.ts';
import { t } from '../src/i18n/index.ts';

/** Coarse feature events (docs/TELEMETRY.md): constant names, never content. */
const APP_EVENTS = ['feature_used'] as const;
/** Screens where a typed value could be lost; a tapped note does not pull the grower off them. */
const EDITING: readonly string[] = ['/weigh', '/send', '/entry'];

// Storage is synchronous, so the first frame already shows today's weight.
if (!applyDemo()) load();

export default function RootLayout() {
  const p = usePaint();
  const path = usePathname();
  useDemoRoute();
  useEffect(() => {
    arrived();
  }, [path]);
  useEffect(() => {
    setBackdrop();
  }, [p]);
  useEffect(() => {
    const opened = (): void => {
      clearDelivered();
      refreshNudge(true);
    };
    opened();
    const app = AppState.addEventListener('change', (s) => {
      if (s === 'active') opened();
    });
    return () => app.remove();
  }, []);
  useEffect(() => {
    // Every note is about the log, which starts on the first screen. Typing in progress is left alone.
    const open = (r: Notifications.NotificationResponse | null): void => {
      if (!r) return;
      Notifications.clearLastNotificationResponse();
      if (!EDITING.includes(path) && router.canDismiss()) router.dismissAll();
    };
    // A tap that launched the app arrives before this listener exists, so it is read once here.
    open(Notifications.getLastNotificationResponse());
    const tap = Notifications.addNotificationResponseReceivedListener(open);
    // Only called while the app is open, where a note is not shown: plan it again.
    const held = Notifications.addNotificationReceivedListener(() => refreshNudge(false, true));
    return () => {
      tap.remove();
      held.remove();
    };
  }, [path]);
  return (
    <TelemetryProvider events={APP_EVENTS}>
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: p.paper },
          headerTintColor: p.ink,
          headerTitleStyle: { color: p.ink, ...ledgerTitle },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: p.paper },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Furrowlot' }} />
        <Stack.Screen name="weigh" options={{ title: t.titleWeigh }} />
        <Stack.Screen name="lot" options={{ title: t.titleLot }} />
        <Stack.Screen name="lots" options={{ title: t.titleAllLots }} />
        <Stack.Screen name="send" options={{ title: t.send }} />
        <Stack.Screen name="bed" options={{ title: t.titleBed }} />
        <Stack.Screen name="setup" options={{ title: t.titleFarmSetup }} />
        <Stack.Screen name="entry" options={{ title: '' }} />
        <Stack.Screen name="settings" options={{ title: t.titleSettings }} />
        <Stack.Screen
          name="tag"
          options={{ title: t.titleCrateTag, presentation: 'fullScreenModal' }}
        />
      </Stack>
      <StatusBar style="auto" />
    </TelemetryProvider>
  );
}
