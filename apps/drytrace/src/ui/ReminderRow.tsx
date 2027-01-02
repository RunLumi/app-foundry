import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { formatReminderTime, type ReminderTime } from '../domain/reminder';
import { localizeError, t } from '../i18n';
import { disableReminders, enableReminders, remindersEnabled, reminderTime, setReminderTime } from '../services/reminders';
import { fonts, MIN_TARGET, space, tabular, useDryTheme } from './theme';

/** Daily reminder switch and time. Permission is requested only when the switch is turned on. */
export function ReminderRow({ hasActiveJob, onMessage }: { hasActiveJob: boolean; onMessage: (text: string, tone: 'info' | 'error') => void }) {
  const { p, dark } = useDryTheme();
  const [on, setOn] = useState(false);
  const [time, setTime] = useState<ReminderTime>({ hour: 17, minute: 0 });
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    remindersEnabled().then(setOn).catch(() => setOn(false));
    reminderTime().then(setTime).catch(() => undefined);
  }, []);

  const toggle = async (next: boolean) => {
    setBusy(true);
    try {
      if (!next) {
        await disableReminders();
        setOn(false);
        onMessage(t.reminderOff, 'info');
      } else {
        const ok = await enableReminders(hasActiveJob);
        setOn(ok);
        onMessage(ok ? t.reminderOn(formatReminderTime(time)) : t.notificationsOff, ok ? 'info' : 'error');
      }
    } catch (e: unknown) {
      onMessage(e instanceof Error ? localizeError(e.message, t) : t.reminderFailed, 'error');
    } finally {
      setBusy(false);
    }
  };

  const pick = (event: DateTimePickerEvent, picked?: Date) => {
    if (Platform.OS === 'android') setPicking(false);
    if (event.type !== 'set' || !picked) return;
    const next = { hour: picked.getHours(), minute: picked.getMinutes() };
    setTime(next);
    setReminderTime(next, hasActiveJob).catch((e: unknown) => onMessage(e instanceof Error ? localizeError(e.message, t) : t.reminderTimeFailed, 'error'));
  };

  const at = new Date();
  at.setHours(time.hour, time.minute, 0, 0);
  return (
    <View>
      <View style={[styles.row, { borderColor: p.rule }]}>
        <Text style={[styles.text, { color: p.ink }]}>{t.dailyReminder}</Text>
        <Switch
          accessibilityLabel={t.dailyReminder}
          value={on}
          onValueChange={(v) => void toggle(v)}
          disabled={busy}
          trackColor={{ true: p.accent, false: p.rule }}
        />
      </View>
      {on ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.reminderTimeSpoken(formatReminderTime(time))}
          accessibilityHint={t.opensTimePicker}
          onPress={() => setPicking((v) => !v)}
          style={[styles.row, { borderColor: p.rule }]}
        >
          <Text style={[styles.text, { color: p.ink }]}>{t.reminderTime}</Text>
          <Text style={[styles.time, tabular, { color: p.accent }]}>{formatReminderTime(time)}</Text>
        </Pressable>
      ) : null}
      {on && picking ? (
        <DateTimePicker value={at} mode="time" display={Platform.OS === 'ios' ? 'spinner' : 'default'} themeVariant={dark ? 'dark' : 'light'}
          accentColor={p.accent} onChange={pick} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: MIN_TARGET + 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, gap: space.m },
  text: { flex: 1, fontFamily: fonts.body, fontSize: 17 },
  time: { fontFamily: fonts.display, fontSize: 20, fontWeight: '700' },
});
