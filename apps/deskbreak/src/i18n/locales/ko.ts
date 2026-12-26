import type { Strings } from '../types.ts';

/** Adds the object particle 을/를 based on whether the last syllable has a final consonant. */
const withObject = (word: string): string => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return `${word}${code >= 0 && code % 28 !== 0 ? '을' : '를'}`;
};

const s: Strings = {
  areas: ['목', '어깨', '손', '눈', '등', '발목'],
  moves: [
    {
      title: '부드럽게 고개 돌리기',
      detail:
        '어깨는 낮게 두세요. 고개를 왼쪽으로 살짝 돌렸다가 가운데로 돌아온 뒤 오른쪽도 해 보세요.',
    },
    {
      title: '귀를 어깨 쪽으로',
      detail:
        '허리를 펴고 앉으세요. 한쪽 귀를 어깨 쪽으로 기울였다가 돌아온 뒤 반대쪽도 하세요. 두 어깨는 낮게 두세요.',
    },
    {
      title: '가슴 열기',
      detail: '허리를 펴고 팔에 힘을 빼세요. 어깨를 뒤아래로 살짝 당겼다가 풀어 주세요.',
    },
    {
      title: '천천히 어깨 돌리기',
      detail: '어깨를 귀 쪽으로 올리고 뒤로 돌린 다음 툭 내려놓으세요. 작고 부드럽게 돌리세요.',
    },
    {
      title: '손 펴기',
      detail: '손목에 힘을 빼세요. 손가락을 천천히 편 뒤 다시 가볍게 오므리세요.',
    },
    {
      title: '손바닥 뒤집기',
      detail:
        '아래팔을 허벅지에 올려놓으세요. 손바닥을 천천히 위로, 그다음 아래로 뒤집으세요. 손목은 부드럽게 두세요.',
    },
    {
      title: '먼 곳 바라보기',
      detail: '화면 너머 멀리 있는 것을 바라보세요. 자연스럽게 깜박이며 다음 안내까지 바라보세요.',
    },
    {
      title: '천천히 원 그리기',
      detail:
        '머리는 고정하세요. 눈으로 천천히 크게 원을 그리고, 깜박인 뒤 반대 방향으로 그리세요.',
    },
    {
      title: '의자에서 몸 돌리기',
      detail:
        '팔을 가볍게 교차하세요. 골반은 고정하고 상체를 양쪽으로 살짝 돌렸다가 가운데로 돌아오세요.',
    },
    {
      title: '옆으로 뻗기',
      detail:
        '한 팔을 들어 위로 넘기듯 부드럽게 뻗으세요. 엉덩이는 의자에 붙이세요. 내린 뒤 반대쪽도 하세요.',
    },
    {
      title: '발끝 뻗고 당기기',
      detail:
        '의자를 잡으세요. 한쪽 다리를 살짝 뻗어 발끝을 멀리 향했다가 몸 쪽으로 당기세요. 발을 바꾸세요.',
    },
    {
      title: '뒤꿈치와 발끝 들기',
      detail:
        '발바닥을 무릎 아래 바닥에 두세요. 뒤꿈치를 들었다 내린 다음 발끝을 드세요. 천천히 하세요.',
    },
  ],
  cues: {
    'Turn left': '왼쪽으로 돌리기',
    'Turn right': '오른쪽으로 돌리기',
    'Tilt left': '왼쪽으로 기울이기',
    'Tilt right': '오른쪽으로 기울이기',
    'Reach left': '왼쪽으로 뻗기',
    'Reach right': '오른쪽으로 뻗기',
    Hold: '유지',
    'Back to center': '가운데로',
    'Back and down': '뒤아래로',
    Release: '풀기',
    Rest: '쉬기',
    Lift: '올리기',
    'Roll back': '뒤로 돌리기',
    'Let them drop': '툭 내리기',
    Settle: '편안하게',
    'Open wide': '활짝 펴기',
    'Curl loosely': '가볍게 오므리기',
    'Palms up': '손바닥 위로',
    'Palms down': '손바닥 아래로',
    'Look far away': '먼 곳 보기',
    Blink: '깜박이기',
    'Circle slowly': '천천히 원 그리기',
    'Circle back': '반대로 돌리기',
    'Lower the arm': '팔 내리기',
    'Point your toes': '발끝 뻗기',
    'Draw them back': '몸 쪽으로 당기기',
    'Switch feet': '발 바꾸기',
    'Heels up': '뒤꿈치 들기',
    Lower: '내리기',
    'Toes up': '발끝 들기',
  },

  reminders: '알림',
  cancel: '취소',
  home: '홈',

  temporaryMode: '임시 모드입니다. 저장과 알림을 사용할 수 없어요.',
  storageUnavailable: '변경 사항은 임시로만 유지돼요. 기기 저장 공간을 사용할 수 없어요.',
  checkNotifications: '알림 설정을 확인하세요.',
  remindersBlocked:
    '알림이 차단되어 있어요. 시스템 설정에서 알림을 허용하거나 알림을 끈 상태로 저장하세요.',
  checkSystemNotifications: '시스템 알림 설정을 확인한 뒤 다시 시도하세요.',
  allowOrTurnOff: '시스템 설정에서 알림을 허용하거나 알림을 끄세요.',
  couldNotSchedule: '알림을 예약하지 못했어요. 다시 시도하세요.',
  systemSettings: '시스템 설정',

  updatingSchedule: '일정 업데이트 중…',
  scheduleUnconfirmed: '일정 미확인',
  remindersOff: '알림 꺼짐',
  nextBreak: (when) => `다음 휴식 · ${when}`,
  noBreaksInWindow: '이 시간대에는 휴식이 없어요',

  breakReady: '다음 휴식 시간이에요.',
  breaksTodayMicro: (n) => `오늘 휴식 ${n}회`,
  takeABreather: '잠깐 숨 돌리세요.',
  movesCount: (n) => `${n} × 30초`,
  sec30: '30초',
  min1: '1분',
  min3: '3분',
  startBreak: '휴식 시작',
  startBreakSpoken: '앉아서 하는 안내 휴식을 시작합니다',
  safetyHome:
    '바퀴가 없는 안정적인 의자를 사용하세요. 부드럽게 움직이고 통증이나 어지러움이 느껴지면 멈추세요.',
  startWith: '시작 부위',
  rotate: '번갈아',
  quietUntil: (when) => `${when}까지 알림 없음`,
  meetingComingUp: '곧 회의가 있나요?',
  resumeSchedule: '일정 재개',
  pauseMinutes: (m) => `${m}분 중지`,
  pauseMinutesSpoken: (m) => `${m}분 동안 알림을 중지합니다`,
  doneForToday: '오늘은 끝',
  setWorkHours: '근무 시간 설정',
  browseGuides: '가이드 보기',
  browseGuidesSpoken: '앉아서 하는 열두 가지 동작을 모두 보여 줍니다',
  browserTrial: '브라우저 체험판 · 이 페이지가 열려 있고 화면에 보일 때만 알림이 나타나요.',

  seatedGuides: '앉아서 하는 가이드',
  guidesIntro:
    '발을 바닥에 붙이세요. 평소처럼 호흡하고 편안한 범위 안에서 움직이세요. 편하게 느껴지는 동작만 하세요. 제한 사항이 있다면 의료진과 상의하세요.',
  chooseArea: (area) => `${area} 선택`,
  chooseAreaSpoken: (area) => `${withObject(area)} 시작으로 휴식합니다`,

  secondsLeft: (n) => `이 동작 ${n}초 남음`,
  sec: '초',
  paused: '일시정지됨',
  now: '지금',
  restWhenYouLike: '원할 때 쉬세요',
  nextMove: (title) => `다음 · ${title}`,
  lastMovement: '마지막 동작',
  resume: '계속',
  pause: '일시정지',
  swapMove: '동작 바꾸기',
  endEarly: '일찍 끝내기',
  stopIfUncomfortable: '불편하면 멈추세요. 언제든 쉬어도 돼요.',
  moveOf: (n, count) => `동작 ${count}개 중 ${n}번째`,
  moveAnnouncement: (n, count, title) => `동작 ${count}개 중 ${n}번째: ${title}`,

  breakComplete: '휴식을 마쳤어요.',
  breaksTodayCount: () => '회 · 오늘 휴식',
  done: '완료',
  doneSpoken: '홈 화면으로 돌아갑니다',

  lastSevenDays: '지난 7일',
  daysWithABreak: (n) => `휴식한 날 ${n}일`,
  dayBreaks: (day, n) => `${day}, 휴식 ${n}회`,

  yourWorkday: '나의 근무일',
  settingsIntroWeb: '브라우저 체험판입니다. 페이지 알림을 받으려면 이 탭을 화면에 띄워 두세요.',
  settingsIntro:
    '기기에서 보내는 조용한 알림이에요. 캘린더에 접근하지 않아요. 알림을 켠 상태로 저장할 때만 알림 권한을 요청해요.',
  remindersOn: '알림 켜짐',
  off: '끔',
  workDays: '근무 요일',
  from: (time) => `시작 ${time}`,
  until: (time) => `종료 ${time}`,
  later: '늦게',
  earlier: '일찍',
  startLater: '시작을 한 시간 늦추기',
  startEarlier: '시작을 한 시간 앞당기기',
  endLater: '종료를 한 시간 늦추기',
  endEarlier: '종료를 한 시간 앞당기기',
  remindEvery: '알림 간격 · 분',
  lunchMuted: '점심 알림 꺼짐 · 12–13',
  muteLunch: '점심 알림 끄기 · 12–13',
  scheduleNote:
    '첫 알림은 근무를 시작하고 한 간격 뒤에 와요. 종료 시각에는 알리지 않아요. 앞으로의 알림(최대 48개)을 새로 고치려면 매주, 그리고 이동한 뒤에 앱을 열어 주세요.',
  comingUp: '예정',
  noUpcoming: '요일을 선택하고 근무 시간을 더 길게 설정하세요.',
  tapsOn: '진동 켜짐',
  tapsOff: '진동 꺼짐',
  tapsOnSpoken: '동작 사이의 가벼운 진동이 켜져 있습니다',
  tapsOffSpoken: '동작 사이의 가벼운 진동이 꺼져 있습니다',
  saveSchedule: '일정 저장',
  updatingReminders: '알림 업데이트 중…',
  onThisDevice: '이 기기에 저장',
  storedNote: '설정과 최근 500개의 완료 시각만 이 기기에 저장돼요. 계정은 필요 없어요.',
  statsNote:
    ' 익명 사용 통계(앱 실행, 사용 시간, 기능 사용 횟수)는 자체 서버로 전송되며, 아래에서 끄기 전까지 켜져 있어요.',
  privacyPolicy: '개인정보 처리방침',
  privacyPolicySpoken: '브라우저에서 DeskBreak 개인정보 처리방침을 엽니다',
  couldNotOpenPrivacy: '개인정보 처리방침을 열지 못했어요.',
  shareHistory: '기록 공유',
  shareHistorySpoken: '완료 시각을 CSV 텍스트로 공유합니다',
  couldNotShare: '기록을 공유하지 못했어요.',
  clearHistory: '기록 지우기',
  clearTitle: '휴식 기록을 지울까요?',
  clearMessage: (n) => `이 기기에 저장된 휴식 시각 ${n}개를 삭제합니다. 설정은 유지됩니다.`,
  clearConfirm: '지우기',
  undoClear: '지우기 취소',
  undoClearSpoken: '방금 지운 휴식 기록을 되돌립니다',
  historyCleared: '기록을 지웠어요.',

  channelName: '조용한 책상 휴식',
  notificationTitle: '화면에서 잠시 벗어날 시간',
  notificationBody: '앉아서 잠깐 쉬어 볼까요? 편할 때 DeskBreak를 열어 주세요.',
};

export default s;
