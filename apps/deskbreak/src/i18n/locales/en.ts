import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

export const en: Strings = {
  areas: ['Neck', 'Shoulders', 'Hands', 'Eyes', 'Back', 'Ankles'],
  moves: [
    {
      title: 'A gentle turn',
      detail:
        'Keep your shoulders low. Turn your head a little left, return to center, then try the right.',
    },
    {
      title: 'Ear toward shoulder',
      detail:
        'Sit tall. Let one ear drift toward its shoulder, return to center, then switch sides. Keep both shoulders low.',
    },
    {
      title: 'Open the chest',
      detail: 'Sit tall with arms relaxed. Ease your shoulders back and down, then release.',
    },
    {
      title: 'Slow shoulder rolls',
      detail:
        'Lift your shoulders toward your ears, roll them back, then let them drop. Keep the circles small and smooth.',
    },
    {
      title: 'Uncurl your hands',
      detail: 'Relax your wrists. Open your fingers slowly, then let them curl loosely again.',
    },
    {
      title: 'Palm flips',
      detail:
        'Rest your forearms on your thighs. Slowly turn your palms up, then down. Keep your wrists soft.',
    },
    {
      title: 'Look into the distance',
      detail:
        'Look beyond your screen at something far away. Blink naturally. Keep looking until the next cue.',
    },
    {
      title: 'Trace a slow circle',
      detail:
        'Keep your head still. Trace a slow, wide circle with your eyes, blink, then circle the other way.',
    },
    {
      title: 'Turn in your chair',
      detail:
        'Cross your arms loosely. Keep hips still and turn your upper body a little each way, returning to center.',
    },
    {
      title: 'Side reach',
      detail:
        'Lift one arm and reach gently up and over. Keep both hips on the seat. Lower it, then switch sides.',
    },
    {
      title: 'Point and flex',
      detail:
        'Hold the seat. Extend one leg a little, point your toes away, then draw them back. Switch feet.',
    },
    {
      title: 'Heel and toe raises',
      detail:
        'Feet flat under your knees. Lift both heels, lower them, then lift your toes. Keep it slow.',
    },
  ],
  cues: {
    'Turn left': 'Turn left',
    'Turn right': 'Turn right',
    'Tilt left': 'Tilt left',
    'Tilt right': 'Tilt right',
    'Reach left': 'Reach left',
    'Reach right': 'Reach right',
    Hold: 'Hold',
    'Back to center': 'Back to center',
    'Back and down': 'Back and down',
    Release: 'Release',
    Rest: 'Rest',
    Lift: 'Lift',
    'Roll back': 'Roll back',
    'Let them drop': 'Let them drop',
    Settle: 'Settle',
    'Open wide': 'Open wide',
    'Curl loosely': 'Curl loosely',
    'Palms up': 'Palms up',
    'Palms down': 'Palms down',
    'Look far away': 'Look far away',
    Blink: 'Blink',
    'Circle slowly': 'Circle slowly',
    'Circle back': 'Circle back',
    'Lower the arm': 'Lower the arm',
    'Point your toes': 'Point your toes',
    'Draw them back': 'Draw them back',
    'Switch feet': 'Switch feet',
    'Heels up': 'Heels up',
    Lower: 'Lower',
    'Toes up': 'Toes up',
  },

  reminders: 'Reminders',
  cancel: 'Cancel',
  home: 'Home',

  temporaryMode: 'Temporary mode. Saving and reminders are unavailable.',
  storageUnavailable: 'Changes are temporary. Device storage is unavailable.',
  checkNotifications: 'Check notification settings.',
  remindersBlocked:
    'Reminders are blocked. Allow notifications in system settings or save with reminders off.',
  checkSystemNotifications: 'Check system notification settings and try again.',
  allowOrTurnOff: 'Allow notifications in system settings, or turn reminders off.',
  couldNotSchedule: 'Reminders could not be scheduled. Try again.',
  systemSettings: 'System settings',

  updatingSchedule: 'Updating schedule…',
  scheduleUnconfirmed: 'Schedule unconfirmed',
  remindersOff: 'Reminders off',
  nextBreak: (when) => `Next break · ${when}`,
  noBreaksInWindow: 'No breaks in this window',

  breakReady: 'Your next break is ready.',
  breaksTodayMicro: (n) => `${plural(n, 'break', 'breaks')} today`,
  takeABreather: 'Take a breather.',
  movesCount: (n) => `${n} × 30 sec`,
  sec30: '30 sec',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Start break',
  startBreakSpoken: 'Starts a guided seated break',
  safetyHome:
    'Use a stable, non-rolling chair. Move gently and stop if you feel pain or dizziness.',
  startWith: 'Start with',
  rotate: 'Rotate',
  quietUntil: (when) => `Quiet until ${when}`,
  meetingComingUp: 'Meeting coming up?',
  resumeSchedule: 'Resume schedule',
  pauseMinutes: (m) => `Pause ${m}m`,
  pauseMinutesSpoken: (m) => `Pause reminders for ${m} minutes`,
  doneForToday: 'Done for today',
  setWorkHours: 'Set work hours',
  browseGuides: 'Browse guides',
  browseGuidesSpoken: 'Shows all twelve seated moves',
  browserTrial: 'Browser trial · Reminders appear only while this page is open and visible.',

  seatedGuides: 'Seated guides',
  guidesIntro:
    'Feet supported. Breathe normally and stay within an easy range. Only do movements that feel comfortable. Check with your clinician if you have restrictions.',
  chooseArea: (area) => `Choose ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Start breaks with ${area.toLowerCase()}`,

  secondsLeft: (n) => `${plural(n, 'second', 'seconds')} left in this move`,
  sec: 'sec',
  paused: 'Paused',
  now: 'Now',
  restWhenYouLike: 'Rest when you like',
  nextMove: (title) => `Next · ${title}`,
  lastMovement: 'Last movement',
  resume: 'Resume',
  pause: 'Pause',
  swapMove: 'Swap move',
  endEarly: 'End early',
  stopIfUncomfortable: 'Stop if uncomfortable. Rest whenever you like.',
  moveOf: (n, count) => `Move ${n} of ${count}`,
  moveAnnouncement: (n, count, title) => `Move ${n} of ${count}: ${title}`,

  breakComplete: 'Break complete.',
  breaksTodayCount: (n) => (n === 1 ? 'break today' : 'breaks today'),
  done: 'Done',
  doneSpoken: 'Returns to the home screen',

  lastSevenDays: 'Last seven days',
  daysWithABreak: (n) => `${plural(n, 'day', 'days')} with a break`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'break', 'breaks')}`,

  yourWorkday: 'Your workday',
  settingsIntroWeb: 'Browser trial. Keep this tab visible for in-page reminders.',
  settingsIntro:
    'Quiet local reminders. No calendar access. We ask for notification permission only when you save with reminders on.',
  remindersOn: 'Reminders on',
  off: 'Off',
  workDays: 'Work days',
  from: (time) => `From ${time}`,
  until: (time) => `Until ${time}`,
  later: 'Later',
  earlier: 'Earlier',
  startLater: 'Start one hour later',
  startEarlier: 'Start one hour earlier',
  endLater: 'End one hour later',
  endEarlier: 'End one hour earlier',
  remindEvery: 'Remind every · minutes',
  lunchMuted: 'Lunch muted · 12–13',
  muteLunch: 'Mute lunch · 12–13',
  scheduleNote:
    'First reminder one interval after starting work. The end hour is quiet. Open weekly and after travel to refresh up to 48 upcoming alerts.',
  comingUp: 'Coming up',
  noUpcoming: 'Select a day and allow a longer work window.',
  tapsOn: 'Gentle taps on',
  tapsOff: 'Gentle taps off',
  tapsOnSpoken: 'Gentle haptic taps between moves are on',
  tapsOffSpoken: 'Gentle haptic taps between moves are off',
  saveSchedule: 'Save schedule',
  updatingReminders: 'Updating reminders…',
  onThisDevice: 'On this device',
  storedNote:
    'Only your settings and the last 500 completion times are saved on this device. No account.',
  statsNote:
    ' Anonymous usage statistics (app opens, session length, feature counts) go to our own server and are on until you turn them off below.',
  privacyPolicy: 'Privacy policy',
  privacyPolicySpoken: 'Opens the DeskBreak privacy policy in your browser',
  couldNotOpenPrivacy: 'Could not open the privacy policy.',
  shareHistory: 'Share history',
  shareHistorySpoken: 'Shares completion times as CSV text',
  couldNotShare: 'Could not share history.',
  clearHistory: 'Clear history',
  clearTitle: 'Clear break history?',
  clearMessage: (n) =>
    `This removes ${plural(n, 'saved break time', 'saved break times')} from this device. Settings stay.`,
  clearConfirm: 'Clear',
  undoClear: 'Undo clear',
  undoClearSpoken: 'Puts back the break history you just cleared',
  historyCleared: 'History cleared.',

  channelName: 'Quiet desk breaks',
  notificationTitle: 'A moment away from the screen',
  notificationBody: 'Ready for a seated break? Open DeskBreak when it suits you.',
};
