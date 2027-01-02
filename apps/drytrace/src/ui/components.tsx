import { useState, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardVisible } from './useKeyboardVisible';
import { dateKey, fromDateKey } from '../domain/dates';
import type { PointStatus } from '../domain/drying';
import { t } from '../i18n';
import { hapticSelection } from './haptics';
import { CARD_RADIUS, fonts, MIN_TARGET, space, statusColor, tabular, useDryTheme } from './theme';
import { KeyboardFill } from './KeyboardFill';

export function ScreenFooter({ footer, inFlow = false }: { footer: ReactNode; inFlow?: boolean }) {
  const { p } = useDryTheme();
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  return (
    <View style={[styles.footer, inFlow && styles.footerFlow, { paddingBottom: (keyboardVisible ? 0 : insets.bottom) + space.m, backgroundColor: p.canvas, borderTopColor: p.rule }]}>
      <View style={styles.column}>{footer}</View>
    </View>
  );
}

export const FOOTER_SPACE = 120;

/** Scrolling form or detail screen with an optional pinned footer. */
export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const { p } = useDryTheme();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardFill style={{ flex: 1, backgroundColor: p.canvas }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.scroll, { paddingBottom: (footer ? FOOTER_SPACE : 40) + insets.bottom }]}
      >
        <View style={styles.column}>{children}</View>
      </ScrollView>
      {footer ? <ScreenFooter footer={footer} inFlow /> : null}
    </KeyboardFill>
  );
}

/** Large title with a short note and an optional trailing control. */
export function TitleBlock({ eyebrow, title, note, right }: { eyebrow?: string; title: string; note?: string; right?: ReactNode }) {
  const { p } = useDryTheme();
  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <View style={styles.flex}>
          {eyebrow ? <Text style={[styles.eyebrow, tabular, { color: p.accent }]}>{eyebrow}</Text> : null}
          <Text accessibilityRole="header" style={[styles.title, { color: p.ink }]}>{title}</Text>
        </View>
        {right}
      </View>
      {note ? <Text style={[styles.note, { color: p.muted }]}>{note}</Text> : null}
    </View>
  );
}

export function SectionLabel({ children, right }: { children: string; right?: ReactNode }) {
  const { p } = useDryTheme();
  return (
    <View style={[styles.sectionRow, { borderBottomColor: p.rule }]}>
      <Text accessibilityRole="header" style={[styles.section, { color: p.ink }]}>{children}</Text>
      {right}
    </View>
  );
}

/** Symbol for each status. Decorative: the word next to it still says the status. */
const STATUS_ICON: Readonly<Record<PointStatus, IconName>> = {
  atGoal: 'done',
  drying: 'drop',
  notRead: 'overdue',
  noGoal: 'info',
};

/** Status in words with a solid indicator bar and symbol; colour is never the only signal. */
export function StatusTag({ status }: { status: PointStatus }) {
  const { p } = useDryTheme();
  const c = statusColor(p, status);
  return (
    <View style={[styles.tag, { borderColor: c }]}>
      <View style={[styles.tagBar, { backgroundColor: c }]} />
      <View style={styles.tagIcon}>
        <Icon name={STATUS_ICON[status]} size={14} color={c} weight="semibold" />
      </View>
      <Text style={[styles.tagText, { color: c }]}>{t.status[status]}</Text>
    </View>
  );
}

export function Button({ label, onPress, kind = 'primary', disabled = false, hint, icon }: {
  label: string; onPress: () => void; kind?: 'primary' | 'quiet' | 'danger'; disabled?: boolean; hint?: string;
  /** Leading symbol. Decorative: the visible label already names the action. */
  icon?: IconName;
}) {
  const { p } = useDryTheme();
  const bg = kind === 'primary' ? p.accent : 'transparent';
  const fg = kind === 'primary' ? p.onAccent : kind === 'danger' ? p.danger : p.ink;
  const border = kind === 'primary' ? p.accent : kind === 'danger' ? p.danger : p.rule;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: bg, borderColor: border, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 }]}
    >
      <View style={styles.buttonInner}>
        {icon ? <Icon name={icon} size={20} color={fg} weight="semibold" /> : null}
        <Text style={[styles.buttonText, { color: fg }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

export function Field({ label, help, error, ...input }: TextInputProps & { label: string; help?: string; error?: string | null }) {
  const { p } = useDryTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: p.ink }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={help}
        placeholderTextColor={p.muted}
        style={[styles.input, { color: p.ink, backgroundColor: p.panel, borderColor: error ? p.danger : p.rule }, input.multiline ? styles.multiline : null]}
        {...input}
      />
      {error ? <Text accessibilityLiveRegion="polite" style={[styles.help, { color: p.danger }]}>{error}</Text>
        : help ? <Text style={[styles.help, { color: p.muted }]}>{help}</Text> : null}
    </View>
  );
}

/** Quick-pick chips that fill a free-text field. The text stays editable. */
export function Suggestions({ label, options, onPick }: { label: string; options: readonly string[]; onPick: (v: string) => void }) {
  const { p } = useDryTheme();
  if (options.length === 0) return null;
  return (
    <View style={styles.suggestions} accessibilityLabel={label}>
      {options.map((o) => (
        <Pressable
          key={o}
          accessibilityRole="button"
          accessibilityLabel={t.chipSpoken(label, o)}
          onPress={() => { hapticSelection(); onPick(o); }}
          style={[styles.chip, { borderColor: p.rule, backgroundColor: p.panel }]}
        >
          <Text style={[styles.chipText, { color: p.ink }]}>{o}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Choice<T extends string>({ label, options, value, onChange, labels, help }: {
  label: string; options: readonly T[]; value: T; onChange: (v: T) => void; labels: Readonly<Record<T, string>>; help?: string;
}) {
  const { p } = useDryTheme();
  return (
    <View style={styles.field} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={[styles.label, { color: p.ink }]}>{label}</Text>
      <View style={styles.chips}>
        {options.map((o) => {
          const on = o === value;
          return (
            <Pressable
              key={o}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => { if (!on) hapticSelection(); onChange(o); }}
              style={[styles.chip, { borderColor: on ? p.accent : p.rule, backgroundColor: on ? p.accent : p.panel }]}
            >
              <Text style={[styles.chipText, { color: on ? p.onAccent : p.ink }]}>{labels[o]}</Text>
            </Pressable>
          );
        })}
      </View>
      {help ? <Text style={[styles.help, { color: p.muted }]}>{help}</Text> : null}
    </View>
  );
}

export function DateField({ label, value, onChange, optional = false, help, maximumDate }: {
  label: string; value: string | null; onChange: (v: string | null) => void; optional?: boolean; help?: string; maximumDate?: Date;
}) {
  const { p, dark } = useDryTheme();
  const [open, setOpen] = useState(false);
  const current = value ? fromDateKey(value) : new Date();
  const handle = (event: DateTimePickerEvent, picked?: Date) => {
    if (Platform.OS === 'android') setOpen(false);
    if (event.type === 'set' && picked) onChange(dateKey(picked));
  };
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: p.ink }]}>{label}</Text>
      <View style={styles.dateRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.fieldValue(label, value ?? t.dateNotSet)}
          accessibilityHint={t.opensDatePicker}
          onPress={() => setOpen((v) => !v)}
          style={[styles.input, styles.dateButton, { backgroundColor: p.panel, borderColor: p.rule }]}
        >
          <Text style={[styles.dateText, tabular, { color: value ? p.ink : p.muted }]}>{value ?? t.chooseDate}</Text>
        </Pressable>
        {optional && value ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t.clearField(label)} onPress={() => onChange(null)} style={styles.clear}>
            <Text style={[styles.chipText, { color: p.accent }]}>{t.clear}</Text>
          </Pressable>
        ) : null}
      </View>
      {help ? <Text style={[styles.help, { color: p.muted }]}>{help}</Text> : null}
      {open ? (
        <DateTimePicker
          value={current}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          themeVariant={dark ? 'dark' : 'light'}
          accentColor={p.accent}
          maximumDate={maximumDate}
          onChange={handle}
        />
      ) : null}
    </View>
  );
}

export function Banner({ text, tone = 'info', onDismiss }: { text: string; tone?: 'info' | 'error'; onDismiss?: () => void }) {
  const { p } = useDryTheme();
  return (
    <View accessibilityRole="alert" style={[styles.banner, { borderLeftColor: tone === 'error' ? p.danger : p.accent, backgroundColor: p.well }]}>
      <Text style={[styles.bannerText, { color: tone === 'error' ? p.danger : p.ink }]}>{text}</Text>
      {onDismiss ? (
        <Pressable accessibilityRole="button" accessibilityLabel={t.dismissMessage} onPress={onDismiss} style={styles.clear}>
          <Text style={[styles.chipText, { color: tone === 'error' ? p.danger : p.ink }]}>{t.dismiss}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Body({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  const { p } = useDryTheme();
  return <Text style={[styles.body, { color: muted ? p.muted : p.ink }]}>{children}</Text>;
}

/** A designed empty state: a symbol, one headline, one hint and an optional action. */
export function EmptyState({ icon, title, hint, action }: { icon: IconName; title: string; hint: string; action?: ReactNode }) {
  const { p } = useDryTheme();
  return (
    <View style={[styles.emptyState, { borderColor: p.rule, backgroundColor: p.panel }]}>
      <Icon name={icon} size={44} color={p.accent} weight="regular" />
      <Text accessibilityRole="header" style={[styles.emptyTitle, { color: p.ink }]}>{title}</Text>
      <Text style={[styles.emptyHint, { color: p.muted }]}>{hint}</Text>
      {action ? <View style={styles.emptyAction}>{action}</View> : null}
    </View>
  );
}

export function HeaderLink({ label, onPress, accessibilityLabel }: { label: string; onPress: () => void; accessibilityLabel?: string }) {
  const { p } = useDryTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? label} onPress={onPress} style={styles.headerLink}>
      <Text style={[styles.headerLinkText, { color: p.accent }]}>{label}</Text>
    </Pressable>
  );
}

/** Centres list content in a readable column on tablets. */
export function Column({ children }: { children: ReactNode }) {
  return <View style={styles.column}>{children}</View>;
}

/** Rounded surface used by job and room cards. */
export function Card({ children }: { children: ReactNode }) {
  const { p } = useDryTheme();
  return <View style={[styles.card, { backgroundColor: p.panel, borderColor: p.rule }]}>{children}</View>;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: space.l },
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  footer: { position: 'absolute', start: 0, end: 0, bottom: 0, paddingHorizontal: 20, paddingTop: space.m, borderTopWidth: StyleSheet.hairlineWidth },
  footerFlow: { position: 'relative' },
  header: { marginBottom: space.l },
  headerRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.m },
  eyebrow: { fontFamily: fonts.display, fontSize: 14, fontWeight: '600', letterSpacing: 0.6, marginBottom: space.xs },
  title: { fontFamily: fonts.display, fontSize: 32, lineHeight: 38, fontWeight: '800', letterSpacing: -0.4 },
  note: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, marginTop: space.s },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: space.xl, marginBottom: space.m, paddingBottom: space.xs, borderBottomWidth: StyleSheet.hairlineWidth },
  section: { fontFamily: fonts.display, fontSize: 20, fontWeight: '700' },
  tag: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 4, overflow: 'hidden', alignSelf: 'flex-start' },
  tagBar: { width: 5, alignSelf: 'stretch' },
  tagIcon: { justifyContent: 'center', paddingStart: 7 },
  tagText: { fontFamily: fonts.display, fontSize: 12, fontWeight: '700', letterSpacing: 0.6, paddingHorizontal: 7, paddingVertical: 3 },
  button: { minHeight: MIN_TARGET + 6, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.l, marginTop: space.s },
  buttonInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.s },
  buttonText: { fontFamily: fonts.display, fontSize: 17, fontWeight: '700' },
  field: { marginBottom: space.l },
  label: { fontFamily: fonts.body, fontSize: 16, fontWeight: '600', marginBottom: space.s },
  input: { minHeight: MIN_TARGET + 4, borderWidth: 1, borderRadius: 10, paddingHorizontal: space.m, fontSize: 17, fontFamily: fonts.body },
  multiline: { minHeight: 96, paddingTop: space.m, textAlignVertical: 'top' },
  help: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, marginTop: space.xs },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s, marginTop: -space.s, marginBottom: space.l },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  chip: { minHeight: MIN_TARGET, justifyContent: 'center', paddingHorizontal: space.m, borderWidth: 1, borderRadius: 22 },
  chipText: { fontFamily: fonts.body, fontSize: 15, fontWeight: '600' },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: space.s },
  dateButton: { flex: 1, justifyContent: 'center' },
  dateText: { fontFamily: fonts.body, fontSize: 17 },
  clear: { minHeight: MIN_TARGET, minWidth: MIN_TARGET, justifyContent: 'center', alignItems: 'center', paddingHorizontal: space.s },
  banner: { borderLeftWidth: 4, borderRadius: 6, padding: space.m, marginBottom: space.l, flexDirection: 'row', alignItems: 'center', gap: space.s },
  bannerText: { flex: 1, fontFamily: fonts.body, fontSize: 15, lineHeight: 21 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, marginBottom: space.s },
  headerLink: { minHeight: MIN_TARGET, minWidth: MIN_TARGET, justifyContent: 'center', alignItems: 'flex-end' },
  headerLinkText: { fontFamily: fonts.body, fontSize: 17, fontWeight: '600' },
  card: { borderRadius: CARD_RADIUS, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  emptyState: { borderWidth: 1, borderStyle: 'dashed', borderRadius: CARD_RADIUS, padding: space.l, marginTop: space.s, alignItems: 'flex-start', gap: space.s },
  emptyTitle: { fontFamily: fonts.display, fontSize: 22, fontWeight: '800' },
  emptyHint: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
  emptyAction: { alignSelf: 'stretch' },
});

/** Shown when a form or detail screen is opened for a record that has been deleted. `message` is one of `t.missing`. */
export function Missing({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <Screen>
      <Body>{message}</Body>
      <Button kind="quiet" label={t.close} icon="close" onPress={onClose} />
    </Screen>
  );
}
