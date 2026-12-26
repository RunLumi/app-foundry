import type { Strings } from '../types.ts';

/** Polish plural forms: one (1), few (2–4, 22–24, …), many (0, 5–21, …). */
const form = (n: number, one: string, few: string, many: string): string => {
  if (n === 1) return one;
  const d = n % 10;
  const h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
};
const plural = (n: number, one: string, few: string, many: string): string =>
  `${n} ${form(n, one, few, many)}`;

const s: Strings = {
  areas: ['Szyja', 'Barki', 'Dłonie', 'Oczy', 'Plecy', 'Kostki'],
  moves: [
    {
      title: 'Łagodny skręt',
      detail:
        'Trzymaj barki nisko. Obróć głowę lekko w lewo, wróć do środka, potem spróbuj w prawo.',
    },
    {
      title: 'Ucho do barku',
      detail:
        'Usiądź prosto. Pochyl ucho w stronę barku, wróć do środka i zmień stronę. Oba barki trzymaj nisko.',
    },
    {
      title: 'Otwórz klatkę piersiową',
      detail: 'Usiądź prosto z luźnymi rękami. Delikatnie cofnij i opuść barki, a potem rozluźnij.',
    },
    {
      title: 'Wolne krążenia barków',
      detail: 'Unieś barki w stronę uszu, przetocz je do tyłu i opuść. Rób małe, płynne kółka.',
    },
    {
      title: 'Rozprostuj dłonie',
      detail: 'Rozluźnij nadgarstki. Powoli otwórz palce, a potem pozwól im znów luźno się zgiąć.',
    },
    {
      title: 'Obracanie dłoni',
      detail:
        'Oprzyj przedramiona na udach. Powoli obróć dłonie wnętrzem do góry, potem w dół. Nadgarstki trzymaj miękko.',
    },
    {
      title: 'Spójrz w dal',
      detail:
        'Spójrz ponad ekran na coś odległego. Mrugaj naturalnie. Patrz do następnej wskazówki.',
    },
    {
      title: 'Narysuj wolne koło',
      detail:
        'Nie ruszaj głową. Zatocz oczami wolne, szerokie koło, mrugnij, a potem w drugą stronę.',
    },
    {
      title: 'Skręt na krześle',
      detail:
        'Skrzyżuj luźno ręce. Biodra trzymaj nieruchomo i lekko skręcaj tułów w obie strony, wracając do środka.',
    },
    {
      title: 'Sięganie w bok',
      detail:
        'Unieś rękę i delikatnie sięgnij w górę i w bok. Oba pośladki zostają na siedzisku. Opuść i zmień stronę.',
    },
    {
      title: 'Obciągnij i zegnij stopę',
      detail:
        'Przytrzymaj się siedziska. Lekko wyprostuj nogę, obciągnij palce, a potem przyciągnij je. Zmień stopę.',
    },
    {
      title: 'Unoszenie pięt i palców',
      detail:
        'Stopy płasko pod kolanami. Unieś obie pięty, opuść, a potem unieś palce. Rób to powoli.',
    },
  ],
  cues: {
    'Turn left': 'Obróć w lewo',
    'Turn right': 'Obróć w prawo',
    'Tilt left': 'Pochyl w lewo',
    'Tilt right': 'Pochyl w prawo',
    'Reach left': 'Sięgnij w lewo',
    'Reach right': 'Sięgnij w prawo',
    Hold: 'Przytrzymaj',
    'Back to center': 'Wróć do środka',
    'Back and down': 'W tył i w dół',
    Release: 'Rozluźnij',
    Rest: 'Odpocznij',
    Lift: 'Unieś',
    'Roll back': 'Przetocz w tył',
    'Let them drop': 'Opuść luźno',
    Settle: 'Uspokój się',
    'Open wide': 'Otwórz szeroko',
    'Curl loosely': 'Zegnij luźno',
    'Palms up': 'Dłonie do góry',
    'Palms down': 'Dłonie w dół',
    'Look far away': 'Spójrz w dal',
    Blink: 'Mrugaj',
    'Circle slowly': 'Wolne koło',
    'Circle back': 'W drugą stronę',
    'Lower the arm': 'Opuść rękę',
    'Point your toes': 'Obciągnij palce',
    'Draw them back': 'Przyciągnij palce',
    'Switch feet': 'Zmień stopę',
    'Heels up': 'Pięty w górę',
    Lower: 'Opuść',
    'Toes up': 'Palce w górę',
  },

  reminders: 'Przypomnienia',
  cancel: 'Anuluj',
  home: 'Start',

  temporaryMode: 'Tryb tymczasowy. Zapisywanie i przypomnienia są niedostępne.',
  storageUnavailable: 'Zmiany są tymczasowe. Pamięć urządzenia jest niedostępna.',
  checkNotifications: 'Sprawdź ustawienia powiadomień.',
  remindersBlocked:
    'Przypomnienia są zablokowane. Zezwól na powiadomienia w ustawieniach systemu lub zapisz z wyłączonymi przypomnieniami.',
  checkSystemNotifications: 'Sprawdź systemowe ustawienia powiadomień i spróbuj ponownie.',
  allowOrTurnOff: 'Zezwól na powiadomienia w ustawieniach systemu albo wyłącz przypomnienia.',
  couldNotSchedule: 'Nie udało się zaplanować przypomnień. Spróbuj ponownie.',
  systemSettings: 'Ustawienia systemu',

  updatingSchedule: 'Aktualizowanie planu…',
  scheduleUnconfirmed: 'Plan niepotwierdzony',
  remindersOff: 'Przypomnienia wyłączone',
  nextBreak: (when) => `Następna przerwa · ${when}`,
  noBreaksInWindow: 'Brak przerw w tym przedziale',

  breakReady: 'Czas na kolejną przerwę.',
  breaksTodayMicro: (n) => `${plural(n, 'przerwa', 'przerwy', 'przerw')} dzisiaj`,
  takeABreather: 'Złap oddech.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Zacznij przerwę',
  startBreakSpoken: 'Rozpoczyna prowadzoną przerwę na siedząco',
  safetyHome:
    'Używaj stabilnego krzesła bez kółek. Poruszaj się łagodnie i przerwij, jeśli poczujesz ból lub zawroty głowy.',
  startWith: 'Zacznij od',
  rotate: 'Na zmianę',
  quietUntil: (when) => `Cisza do ${when}`,
  meetingComingUp: 'Zaraz spotkanie?',
  resumeSchedule: 'Wznów plan',
  pauseMinutes: (m) => `Pauza ${m} min`,
  pauseMinutesSpoken: (m) => `Wstrzymaj przypomnienia na ${plural(m, 'minutę', 'minuty', 'minut')}`,
  doneForToday: 'Koniec na dziś',
  setWorkHours: 'Ustaw godziny pracy',
  browseGuides: 'Przeglądaj ćwiczenia',
  browseGuidesSpoken: 'Pokazuje wszystkie dwanaście ruchów na siedząco',
  browserTrial:
    'Wersja próbna w przeglądarce · Przypomnienia pojawiają się tylko, gdy ta strona jest otwarta i widoczna.',

  seatedGuides: 'Ćwiczenia na siedząco',
  guidesIntro:
    'Stopy oparte. Oddychaj normalnie i poruszaj się w wygodnym zakresie. Wykonuj tylko ruchy, które są dla ciebie komfortowe. Jeśli masz ograniczenia, skonsultuj się z lekarzem.',
  chooseArea: (area) => `Wybierz: ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Zaczynaj przerwy od partii: ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${form(n, 'Została', 'Zostały', 'Zostało')} ${plural(n, 'sekunda', 'sekundy', 'sekund')} tego ruchu`,
  sec: 's',
  paused: 'Wstrzymano',
  now: 'Teraz',
  restWhenYouLike: 'Odpocznij, kiedy chcesz',
  nextMove: (title) => `Dalej · ${title}`,
  lastMovement: 'Ostatni ruch',
  resume: 'Wznów',
  pause: 'Wstrzymaj',
  swapMove: 'Zmień ruch',
  endEarly: 'Zakończ wcześniej',
  stopIfUncomfortable: 'Przerwij, jeśli czujesz dyskomfort. Odpoczywaj, kiedy chcesz.',
  moveOf: (n, count) => `Ruch ${n} z ${count}`,
  moveAnnouncement: (n, count, title) => `Ruch ${n} z ${count}: ${title}`,

  breakComplete: 'Przerwa zakończona.',
  breaksTodayCount: (n) => `${form(n, 'przerwa', 'przerwy', 'przerw')} dzisiaj`,
  done: 'Gotowe',
  doneSpoken: 'Wraca do ekranu głównego',

  lastSevenDays: 'Ostatnie siedem dni',
  daysWithABreak: (n) => `${plural(n, 'dzień', 'dni', 'dni')} z przerwą`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'przerwa', 'przerwy', 'przerw')}`,

  yourWorkday: 'Twój dzień pracy',
  settingsIntroWeb:
    'Wersja próbna w przeglądarce. Aby widzieć przypomnienia na stronie, nie ukrywaj tej karty.',
  settingsIntro:
    'Ciche, lokalne przypomnienia. Bez dostępu do kalendarza. O zgodę na powiadomienia prosimy tylko przy zapisie z włączonymi przypomnieniami.',
  remindersOn: 'Przypomnienia włączone',
  off: 'Wyłączone',
  workDays: 'Dni pracy',
  from: (time) => `Od ${time}`,
  until: (time) => `Do ${time}`,
  later: 'Później',
  earlier: 'Wcześniej',
  startLater: 'Zacznij godzinę później',
  startEarlier: 'Zacznij godzinę wcześniej',
  endLater: 'Skończ godzinę później',
  endEarlier: 'Skończ godzinę wcześniej',
  remindEvery: 'Przypominaj co · minuty',
  lunchMuted: 'Cichy lunch · 12–13',
  muteLunch: 'Wycisz lunch · 12–13',
  scheduleNote:
    'Pierwsze przypomnienie pojawia się po jednym odstępie od rozpoczęcia pracy. Godzina zakończenia jest cicha. Otwieraj aplikację co tydzień i po podróży, aby odświeżyć do 48 nadchodzących alertów.',
  comingUp: 'Wkrótce',
  noUpcoming: 'Wybierz dzień i ustaw dłuższy czas pracy.',
  tapsOn: 'Wibracje włączone',
  tapsOff: 'Wibracje wyłączone',
  tapsOnSpoken: 'Delikatne wibracje między ruchami są włączone',
  tapsOffSpoken: 'Delikatne wibracje między ruchami są wyłączone',
  saveSchedule: 'Zapisz plan',
  updatingReminders: 'Aktualizowanie przypomnień…',
  onThisDevice: 'Na tym urządzeniu',
  storedNote:
    'Na tym urządzeniu zapisywane są tylko twoje ustawienia i ostatnie 500 godzin ukończenia. Bez konta.',
  statsNote:
    ' Anonimowe statystyki użycia (otwarcia aplikacji, długość sesji, liczba użyć funkcji) trafiają na nasz własny serwer i są włączone, dopóki nie wyłączysz ich poniżej.',
  privacyPolicy: 'Polityka prywatności',
  privacyPolicySpoken: 'Otwiera politykę prywatności DeskBreak w przeglądarce',
  couldNotOpenPrivacy: 'Nie udało się otworzyć polityki prywatności.',
  shareHistory: 'Udostępnij historię',
  shareHistorySpoken: 'Udostępnia godziny ukończenia jako tekst CSV',
  couldNotShare: 'Nie udało się udostępnić historii.',
  clearHistory: 'Wyczyść historię',
  clearTitle: 'Wyczyścić historię przerw?',
  clearMessage: (n) =>
    `Z tego urządzenia ${form(n, 'zostanie usunięty', 'zostaną usunięte', 'zostanie usuniętych')} ${plural(n, 'zapisany czas przerwy', 'zapisane czasy przerw', 'zapisanych czasów przerw')}. Ustawienia pozostaną.`,
  clearConfirm: 'Wyczyść',
  undoClear: 'Cofnij czyszczenie',
  undoClearSpoken: 'Przywraca właśnie wyczyszczoną historię przerw',
  historyCleared: 'Historia wyczyszczona.',

  channelName: 'Ciche przerwy przy biurku',
  notificationTitle: 'Chwila z dala od ekranu',
  notificationBody: 'Czas na przerwę na siedząco? Otwórz DeskBreak, gdy ci wygodnie.',
};

export default s;
