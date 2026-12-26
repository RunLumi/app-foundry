import React, { useEffect, useRef, useState } from 'react';
import {
  useColorScheme,
  useWindowDimensions,
  AppState,
  AccessibilityInfo,
  Alert,
  BackHandler,
  View,
  Text,
  ScrollView,
  Linking,
  Share,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  type Settings,
  defaults,
  dayKey,
  schedule,
  untilTomorrow,
  routine,
  moves,
  areas,
  type Session,
  type Review,
  left,
  pause,
  stage,
  cueAt,
  reviewDue,
  swapMove,
  clearHistory,
  type Cleared,
} from './src/core.ts';
import { t, caps, clock, cueText, moveText, weekdayName } from './src/i18n/index.ts';
import { Room } from './src/Room';
import { Ring } from './src/Ring';
import { Badge, Button, Enter, Steps, Week } from './src/ui';
import { ThemeContext, darkTheme, lightTheme, serif, useTheme } from './src/theme';
import { StatusBar } from 'expo-status-bar';
import { TelemetryConsentToggle, TelemetryProvider, useTelemetryConsent } from '@foundry/telemetry';
import {
  read,
  write,
  webPreview,
  sync,
  permit,
  tap,
  success,
  appVersion,
  reviewAvailable,
  requestReview,
  useKeepAwake,
} from './src/device';

const when = (time: number) =>
  dayKey(new Date()) === dayKey(new Date(time))
    ? clock(time)
    : weekdayName(new Date(time).getDay()) + ' ' + clock(time);
type Data = {
  settings: Settings;
  history: number[];
  area: number;
  duration: number;
  /** Last native review request, kept so it is asked at most once per version and 120 days. */
  review?: Review | null;
};
const initial: Data = { settings: defaults, history: [], area: 0, duration: 60 };
function load(): Data | null {
  try {
    const raw = read();
    if (!raw) return initial;
    const obj = JSON.parse(raw);
    if (
      !Array.isArray(obj.history) ||
      !Array.isArray(obj.settings?.days) ||
      !areas[obj.area] ||
      ![30, 60, 180].includes(obj.duration)
    )
      return null;
    const r = obj.review;
    const review =
      r && typeof r.at === 'number' && typeof r.version === 'string'
        ? { at: r.at, version: r.version }
        : null;
    return { ...obj, review };
  } catch {
    return null;
  }
}
function Awake() {
  useKeepAwake();
  return null;
}
export default function App() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;
  return (
    <TelemetryProvider>
      <ThemeContext.Provider value={theme}>
        <SafeAreaProvider>
          <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
          <SafeAreaView style={{ flex: 1, backgroundColor: theme.c.paper }}>
            <Desk />
          </SafeAreaView>
        </SafeAreaProvider>
      </ThemeContext.Provider>
    </TelemetryProvider>
  );
}
function Desk() {
  const { c, styles } = useTheme();
  const { available: statsAvailable } = useTelemetryConsent();
  const compact = useWindowDimensions().height < 680;
  const [stored] = useState(load);
  const [data, setData] = useState(stored ?? initial);
  const [screen, setScreen] = useState<'home' | 'session' | 'done' | 'settings' | 'guide'>('home');
  const [session, setSession] = useState<Session | null>(null);
  const [now, setNow] = useState(Date.now);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState(data.settings);
  const [busy, setBusy] = useState(false);
  const [due, setDue] = useState(false);
  const [undo, setUndo] = useState<Cleared | null>(null);
  const [ready, setReady] = useState(false);
  const ref = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const ended = useRef(false),
    lastStep = useRef(0),
    lastBeat = useRef(0),
    revision = useRef(0),
    shown = useRef(false),
    latest = useRef(data),
    current = useRef(screen);
  latest.current = data;
  current.current = screen;
  const p = data.settings;
  const ms = session ? left(session, now) : 0;
  const step = session ? stage(session, ms) : 0;
  // Time into the current 30-second move; the figure, ring and cue all read from this one clock.
  const elapsed = session ? 30000 * (session.steps.length - step) - ms : 0;
  const stepStart =
    session && session.anchor !== null
      ? session.anchor + session.remaining - 30000 * (session.steps.length - step)
      : null;
  // Android Back returns to home from any inner screen; during a break it ends the break like "End early".
  useEffect(() => {
    if (screen === 'home') return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'session') setSession(null);
      setScreen('home');
      return true;
    });
    return () => sub.remove();
  }, [screen]);
  const index = session?.steps[step] ?? 0;
  const move = moves[index]!;
  const beat = cueAt(move, elapsed);
  const next = schedule(p, now)[0];
  const today = data.history.filter((t) => dayKey(new Date(t)) === dayKey(new Date(now))).length;
  function persist(d: Data) {
    setData(d);
    if (!stored) return;
    try {
      write(JSON.stringify(d));
    } catch {
      setError(t.storageUnavailable);
    }
  }
  useEffect(() => {
    ref.current?.scrollTo({ y: 0, animated: false });
    setUndo(null);
    shown.current = true;
  }, [screen]);
  useEffect(() => {
    const onDue = () => setDue(true);
    if (webPreview) window.addEventListener('deskbreak', onDue);
    const sub = AppState.addEventListener('change', (state) => {
      const t = Date.now();
      if (state !== 'active') setSession((prev) => (prev ? pause(prev, t) : null));
      else {
        setNow(t);
        setReady(true);
        revision.current++;
        setData((d) => ({ ...d, settings: { ...d.settings } }));
      }
    });
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => {
      sub.remove();
      clearInterval(timer);
      if (webPreview) window.removeEventListener('deskbreak', onDue);
    };
  }, []);
  useEffect(() => {
    if (!stored) return;
    const rev = ++revision.current;
    if (!ready && !p.enabled) return;
    setBusy(true);
    setError('');
    sync(p)
      .catch((e) => {
        if (rev === revision.current) setError(e.message || t.checkNotifications);
      })
      .finally(() => {
        if (rev === revision.current) setBusy(false);
      });
  }, [p, ready, stored]);
  useEffect(() => {
    if (!session || session.anchor === null) return;
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [session]);
  useEffect(() => {
    if (!session || ended.current) return;
    if (step !== lastStep.current) {
      lastStep.current = step;
      lastBeat.current = beat;
      if (p.taps) tap();
      announce(step);
    } else if (beat !== lastBeat.current) {
      lastBeat.current = beat;
      if (p.taps && move.phases[beat]?.tap) tap();
    }
    if (ms > 0) return;
    ended.current = true;
    const t = Date.now();
    if (p.taps) success();
    persist({
      ...data,
      history: [...data.history, t].slice(-500),
      settings: { ...p, lastBreak: t },
    });
    setSession(null);
    setScreen('done');
  }, [session, ms, step, beat, move, p, data]);
  function begin() {
    const t = Date.now();
    ended.current = false;
    lastStep.current = 0;
    lastBeat.current = 0;
    setDue(false);
    setNow(t);
    setSession({
      steps: routine(data.area, data.duration, data.history.length),
      remaining: data.duration * 1000,
      anchor: t,
    });
    setScreen('session');
  }
  function change(settings: Settings) {
    setReady(true);
    persist({ ...data, settings });
    setNow(Date.now());
    setDue(false);
    setScreen('home');
  }
  async function apply() {
    if (busy) return;
    if (draft.enabled && !webPreview) {
      setBusy(true);
      try {
        if (!(await permit())) {
          setError(t.remindersBlocked);
          return;
        }
      } catch {
        setError(t.checkSystemNotifications);
        return;
      } finally {
        setBusy(false);
      }
    }
    change(draft);
  }
  /**
   * After repeat use, at a natural pause (back home from a finished break), ask the platform's
   * review sheet once. The attempt is saved before the request so it is never retried.
   */
  function askLater() {
    setTimeout(() => {
      const d = latest.current;
      if (
        current.current !== 'home' ||
        !reviewDue(d.history, d.review ?? null, appVersion, Date.now())
      )
        return;
      void reviewAvailable().then((ok) => {
        if (!ok || current.current !== 'home') return;
        persist({ ...latest.current, review: { at: Date.now(), version: appVersion } });
        requestReview();
      });
    }, 1200);
  }
  /** VoiceOver and TalkBack hear each new move once (never each beat), and only with a screen reader on. */
  function announce(n: number) {
    if (!session) return;
    const count = session.steps.length;
    const title = moveText(session.steps[n] ?? 0).title;
    void AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => {
        if (on) AccessibilityInfo.announceForAccessibility(t.moveAnnouncement(n + 1, count, title));
      })
      .catch(() => undefined);
  }
  function clearNow() {
    const cleared = clearHistory(data.history, p.lastBreak);
    persist({
      ...data,
      history: cleared.history,
      settings: { ...p, lastBreak: cleared.lastBreak },
    });
    setDraft({ ...draft, lastBreak: cleared.lastBreak });
    setUndo(cleared.undo);
  }
  function confirmClear() {
    const message = t.clearMessage(data.history.length);
    // React Native Web has no Alert; the browser trial uses the page's own confirm dialog.
    if (webPreview) {
      if (window.confirm(t.clearTitle + '\n' + message)) clearNow();
      return;
    }
    Alert.alert(t.clearTitle, message, [
      { text: t.cancel, style: 'cancel' },
      { text: t.clearConfirm, style: 'destructive', onPress: clearNow },
    ]);
  }
  function restore(saved: Cleared) {
    const latestData = latest.current;
    const lastBreak = Math.max(saved.lastBreak, latestData.settings.lastBreak);
    persist({
      ...latestData,
      history: [...saved.history, ...latestData.history].slice(-500),
      settings: { ...latestData.settings, lastBreak },
    });
    setDraft({ ...draft, lastBreak });
    setUndo(null);
  }
  function settings() {
    setDraft(p);
    setScreen('settings');
  }
  const buttons = (
    options: number[],
    selected: number,
    fn: (n: number) => void,
    label: (n: number) => string,
  ) => (
    <View style={styles.row}>
      {options.map((n) => (
        <Button key={n} label={label(n)} wide active={n === selected} act={() => fn(n)} />
      ))}
    </View>
  );
  const quiet = p.quietUntil > now;
  const nextText = busy
    ? t.updatingSchedule
    : error
      ? t.scheduleUnconfirmed
      : !p.enabled
        ? t.remindersOff
        : next
          ? t.nextBreak(when(next))
          : t.noBreaksInWindow;
  return (
    <ScrollView
      ref={ref}
      contentContainerStyle={[styles.shell, compact && screen === 'session' && { gap: 8 }]}
    >
      <View style={[styles.row, { justifyContent: 'space-between' }]}>
        <View style={styles.row}>
          <View
            style={{
              backgroundColor: '#DE633D',
              height: 22,
              width: 22,
              borderTopLeftRadius: 13,
              borderBottomRightRadius: 13,
            }}
          />
          <Text style={{ fontFamily: serif, fontSize: 24, color: c.ink }}>DeskBreak</Text>
        </View>
        {screen === 'home' ? (
          <Button label={t.reminders} icon="bell" act={settings} />
        ) : screen !== 'session' ? (
          <Button
            label={screen === 'settings' ? t.cancel : t.home}
            icon={screen === 'settings' ? 'close' : 'home'}
            act={() => {
              setScreen('home');
            }}
          />
        ) : null}
      </View>
      {!stored && <Text style={styles.body}>{t.temporaryMode}</Text>}
      {!!error && (
        <View style={styles.panel}>
          <Text accessibilityRole="alert" style={styles.body}>
            {error}
          </Text>
          {!webPreview && (
            <Button
              label={t.systemSettings}
              icon="settings"
              act={() => void Linking.openSettings()}
            />
          )}
        </View>
      )}
      <Enter
        key={screen}
        still={!shown.current}
        style={{ gap: compact && screen === 'session' ? 8 : 15 }}
      >
        {screen === 'home' && (
          <>
            {due && (
              <Text accessibilityRole="alert" style={styles.strong}>
                {t.breakReady}
              </Text>
            )}
            <View style={{ gap: 6 }}>
              <Text style={styles.micro}>{caps(t.breaksTodayMicro(today))}</Text>
              <Text style={styles.title}>{t.takeABreather}</Text>
            </View>
            <Room />
            <View style={styles.row}>
              <Text style={[styles.strong, { flex: 1 }]}>
                {moveText(routine(data.area, data.duration, data.history.length)[0]!).title}
              </Text>
              <Text style={styles.body}>{t.movesCount(data.duration / 30)}</Text>
            </View>
            {buttons(
              [30, 60, 180],
              data.duration,
              (d) => persist({ ...data, duration: d }),
              (d) => (d === 30 ? t.sec30 : d === 60 ? t.min1 : t.min3),
            )}
            <Button label={t.startBreak} hint={t.startBreakSpoken} icon="play" main act={begin} />
            <Text style={styles.body}>{t.safetyHome}</Text>
            <Text style={styles.micro}>{caps(t.startWith)}</Text>
            <View style={styles.row}>
              {areas.map((a, i) => (
                <Button
                  key={a}
                  label={i ? t.areas[i - 1]! : t.rotate}
                  active={data.area === i}
                  act={() => persist({ ...data, area: i })}
                />
              ))}
            </View>
            <View style={styles.panel}>
              <Text style={styles.strong}>{nextText}</Text>
              {p.enabled ? (
                <>
                  <Text style={styles.body}>
                    {quiet ? t.quietUntil(when(p.quietUntil)) : t.meetingComingUp}
                  </Text>
                  <View style={styles.row}>
                    {quiet ? (
                      <Button
                        label={t.resumeSchedule}
                        icon="bell"
                        act={() => change({ ...p, quietUntil: 0 })}
                      />
                    ) : (
                      <>
                        {[30, 60].map((m) => (
                          <Button
                            key={m}
                            label={t.pauseMinutes(m)}
                            hint={t.pauseMinutesSpoken(m)}
                            icon="pause"
                            act={() => change({ ...p, quietUntil: Date.now() + m * 60000 })}
                          />
                        ))}
                        <Button
                          label={t.doneForToday}
                          icon="moon"
                          act={() => change({ ...p, quietUntil: untilTomorrow(Date.now()) })}
                        />
                      </>
                    )}
                  </View>
                </>
              ) : (
                <Button label={t.setWorkHours} icon="clock" act={settings} />
              )}
            </View>
            <Button
              label={t.browseGuides}
              hint={t.browseGuidesSpoken}
              icon="list"
              act={() => setScreen('guide')}
            />
            <Week history={data.history} now={now} />
            {webPreview && <Text style={styles.body}>{t.browserTrial}</Text>}
          </>
        )}
        {screen === 'guide' && (
          <>
            <Text style={styles.title}>{t.seatedGuides}</Text>
            <Text style={styles.body}>{t.guidesIntro}</Text>
            {t.areas.map((name, a) => (
              <View key={a} style={styles.panel}>
                <Text style={styles.micro}>{caps(name)}</Text>
                {moves.map((m, i) =>
                  m.area === a ? (
                    <View key={i} style={{ gap: 4 }}>
                      <Text style={styles.strong}>{moveText(i).title}</Text>
                      <Text style={styles.body}>{moveText(i).detail}</Text>
                    </View>
                  ) : null,
                )}
                <Button
                  label={t.chooseArea(name)}
                  hint={t.chooseAreaSpoken(name)}
                  icon="chevronRight"
                  act={() => {
                    persist({ ...data, area: a + 1 });
                    setScreen('home');
                  }}
                />
              </View>
            ))}
          </>
        )}
        {screen === 'session' && session && (
          <>
            {session.anchor !== null && <Awake />}
            <View style={[styles.row, { justifyContent: 'space-between' }]}>
              <Text style={styles.micro}>{caps(t.areas[move.area]!)}</Text>
              <Steps count={session.steps.length} current={step} />
            </View>
            <Text
              accessibilityLiveRegion="polite"
              style={[styles.title, compact && { fontSize: 29 }]}
            >
              {moveText(index).title}
            </Text>
            <Room move={index} startAt={stepStart} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              <Ring
                fraction={Math.min(1, elapsed / 30000)}
                ms={30000}
                startAt={stepStart}
                size={compact ? 92 : 112}
                color={c.accent}
                track={c.sage}
                label={t.secondsLeft(Math.max(0, Math.ceil((30000 - elapsed) / 1000)))}
              >
                <Text
                  style={[
                    styles.title,
                    { fontSize: compact ? 30 : 36, fontVariant: ['tabular-nums'] },
                  ]}
                >
                  {Math.max(0, Math.ceil((30000 - elapsed) / 1000))}
                </Text>
                <Text style={[styles.micro, { letterSpacing: 1 }]}>{caps(t.sec)}</Text>
              </Ring>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.micro}>{caps(session.anchor === null ? t.paused : t.now)}</Text>
                <Text style={[styles.strong, { fontSize: 22, fontFamily: serif }]}>
                  {session.anchor === null ? t.restWhenYouLike : cueText(move.phases[beat]!.cue)}
                </Text>
                <Text style={styles.body}>
                  {session.steps[step + 1] !== undefined
                    ? t.nextMove(moveText(session.steps[step + 1]!).title)
                    : t.lastMovement}
                </Text>
              </View>
            </View>
            <Text
              style={[
                styles.body,
                { fontSize: compact ? 16 : 18, lineHeight: compact ? 22 : 26, color: c.ink },
              ]}
            >
              {moveText(index).detail}
            </Text>
            <View style={styles.row}>
              <Button
                main
                wide
                label={session.anchor === null ? t.resume : t.pause}
                icon={session.anchor === null ? 'play' : 'pause'}
                act={() => {
                  const t = Date.now();
                  setNow(t);
                  setSession(
                    session.anchor === null ? { ...session, anchor: t } : pause(session, t),
                  );
                }}
              />
              <Button
                label={t.swapMove}
                icon="swap"
                act={() => {
                  const steps = session.steps.slice();
                  steps[step] = swapMove(index);
                  setSession({ ...session, steps });
                }}
              />
            </View>
            <Button
              label={t.endEarly}
              icon="stop"
              act={() => {
                setSession(null);
                setScreen('home');
              }}
            />
            <Text style={styles.body}>{t.stopIfUncomfortable}</Text>
          </>
        )}
        {screen === 'done' && (
          <>
            <Text style={styles.title}>{t.breakComplete}</Text>
            <View>
              <Room />
              <Badge />
            </View>
            <View style={[styles.row, { flexWrap: 'nowrap', gap: 14 }]}>
              <Text
                style={[
                  styles.title,
                  { fontSize: 52, lineHeight: 58, fontVariant: ['tabular-nums'] },
                ]}
              >
                {today}
              </Text>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.strong}>{t.breaksTodayCount(today)}</Text>
                <Text style={styles.body}>{nextText}</Text>
              </View>
            </View>
            <Button
              label={t.done}
              hint={t.doneSpoken}
              icon="done"
              main
              act={() => {
                setScreen('home');
                askLater();
              }}
            />
            <Week history={data.history} now={now} />
          </>
        )}
        {screen === 'settings' && (
          <>
            <Text style={styles.title}>{t.yourWorkday}</Text>
            <Text style={styles.body}>{webPreview ? t.settingsIntroWeb : t.settingsIntro}</Text>
            <View style={styles.row}>
              {[false, true].map((on) => (
                <Button
                  key={String(on)}
                  wide
                  label={on ? t.remindersOn : t.off}
                  active={draft.enabled === on}
                  act={() => setDraft({ ...draft, enabled: on })}
                />
              ))}
            </View>
            {draft.enabled && (
              <>
                <Text style={styles.micro}>{caps(t.workDays)}</Text>
                <View style={styles.row}>
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <Button
                      key={i}
                      label={weekdayName(i)}
                      hint={weekdayName(i, 'long')}
                      active={draft.days.includes(i)}
                      act={() =>
                        setDraft({
                          ...draft,
                          days: draft.days.includes(i)
                            ? draft.days.filter((x) => x !== i)
                            : [...draft.days, i],
                        })
                      }
                    />
                  ))}
                </View>
                {(['start', 'end'] as const).map((key) => (
                  <View style={[styles.row, { justifyContent: 'space-between' }]} key={key}>
                    <Text style={styles.strong}>
                      {(key === 'start' ? t.from : t.until)(
                        String(draft[key]).padStart(2, '0') + ':00',
                      )}
                    </Text>
                    <View style={styles.row}>
                      {[-1, 1].map((d) => (
                        <Button
                          key={d}
                          label={d === 1 ? t.later : t.earlier}
                          icon={d === 1 ? 'increment' : 'decrement'}
                          iconOnly
                          hint={
                            key === 'start'
                              ? d === 1
                                ? t.startLater
                                : t.startEarlier
                              : d === 1
                                ? t.endLater
                                : t.endEarlier
                          }
                          act={() => {
                            const n = draft[key] + d;
                            if (
                              n >= 0 &&
                              n <= 24 &&
                              (key === 'start' ? n < draft.end : n > draft.start)
                            )
                              setDraft({ ...draft, [key]: n });
                          }}
                        />
                      ))}
                    </View>
                  </View>
                ))}
                <Text style={styles.micro}>{caps(t.remindEvery)}</Text>
                {buttons(
                  [30, 45, 60, 90, 120],
                  draft.interval,
                  (n) => setDraft({ ...draft, interval: n }),
                  String,
                )}
                <Button
                  label={draft.lunch ? t.lunchMuted : t.muteLunch}
                  icon="feed"
                  active={draft.lunch}
                  act={() => setDraft({ ...draft, lunch: !draft.lunch })}
                />
                <Text style={styles.body}>{t.scheduleNote}</Text>
                <View style={styles.panel}>
                  <Text style={styles.strong}>{t.comingUp}</Text>
                  <Text style={styles.body}>
                    {schedule(draft, now).slice(0, 3).map(when).join('   ·   ') || t.noUpcoming}
                  </Text>
                </View>
              </>
            )}
            {!webPreview && (
              <Button
                label={draft.taps ? t.tapsOn : t.tapsOff}
                hint={draft.taps ? t.tapsOnSpoken : t.tapsOffSpoken}
                icon="haptics"
                active={draft.taps}
                act={() => setDraft({ ...draft, taps: !draft.taps })}
              />
            )}
            {stored && !busy && (!draft.enabled || schedule(draft, now).length > 0) && (
              <Button main label={t.saveSchedule} icon="save" act={() => void apply()} />
            )}
            {busy && <Text style={styles.body}>{t.updatingReminders}</Text>}
            <Text style={styles.micro}>{caps(t.onThisDevice)}</Text>
            <Text style={styles.body}>
              {t.storedNote}
              {statsAvailable ? t.statsNote : ''}
            </Text>
            <TelemetryConsentToggle
              p={{
                ink: c.ink,
                muted: c.muted,
                accent: c.accent,
                border: c.border,
                surface: c.card,
              }}
            />
            <Button
              label={t.privacyPolicy}
              hint={t.privacyPolicySpoken}
              icon="privacy"
              act={() =>
                void Linking.openURL('https://runlumi.app/apps/deskbreak/privacy/').catch(() =>
                  setError(t.couldNotOpenPrivacy),
                )
              }
            />
            {!webPreview && (
              <Button
                label={t.shareHistory}
                hint={t.shareHistorySpoken}
                icon="share"
                act={() =>
                  void Share.share({
                    message: [
                      'completed_utc',
                      ...data.history.map((t) => new Date(t).toISOString()),
                    ].join('\n'),
                  }).catch(() => setError(t.couldNotShare))
                }
              />
            )}
            {undo ? (
              <>
                <Text accessibilityLiveRegion="polite" style={styles.body}>
                  {t.historyCleared}
                </Text>
                <Button
                  label={t.undoClear}
                  hint={t.undoClearSpoken}
                  icon="undo"
                  act={() => restore(undo)}
                />
              </>
            ) : (
              data.history.length > 0 && (
                <Button label={t.clearHistory} icon="delete" act={confirmClear} />
              )
            )}
          </>
        )}
      </Enter>
    </ScrollView>
  );
}
