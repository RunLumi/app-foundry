import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: '황동색', signal: '빨간색', teal: '청록색', cobalt: '파란색', moss: '초록색', plum: '자두색' },

  countersTitle: '카운터',
  addCounter: '카운터 추가',
  defaultName: '카운터',
  emptyTitle: '무엇이든 세어 보세요',
  emptyHint: '입장 인원, 트랙 바퀴, 운동 횟수, 뜨개 단수. 한 번 탭이면 됩니다.',
  openSettings: '설정',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, 목표 ${goal} 중 ${count}`),
  openHint: '카운터를 엽니다.',
  goalShort: (goal) => `목표 ${goal}`,

  back: '뒤로',
  plateHint: (step) => `아무 곳이나 탭하면 ${step}씩 더합니다. 위나 아래로 쓸어 숫자를 바꿉니다.`,
  minus: (step) => `${step}만큼 빼기`,
  undo: '마지막 탭 실행 취소',
  edit: '카운터 편집',
  history: '기록',
  reset: '초기화',
  resetHint: '길게 눌러 초기화',
  savedToHistory: '기록에 저장됨',
  undoReset: '실행 취소',
  goalReached: '목표 달성',
  pace: (perMinute) => `분당 ${perMinute}`,
  lastMinute: (n) => `최근 1분간 ${n}`,
  sinceLast: (clock) => `마지막 탭 ${clock} 전`,
  sessionTime: (clock) => `세션 ${clock}`,
  notStarted: '탭하여 세기 시작',
  atLimit: '더 이상 셀 수 없는 최댓값입니다.',

  editTitle: '카운터 편집',
  name: '이름',
  step: '증가 단위',
  stepSpoken: (n) => `증가 단위 ${n}`,
  goal: '목표',
  noGoal: '목표 없음',
  goalValue: (n) => `목표 ${n}`,
  lessGoal: '목표 낮추기',
  moreGoal: '목표 높이기',
  colorLabel: '색상',
  save: '저장',
  cancel: '취소',
  deleteCounter: '삭제',
  deleteTitle: (name) => `‘${name}’ 카운터를 삭제할까요?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `현재 숫자 ${count} 기록이 영구적으로 삭제됩니다.`
      : `현재 숫자 ${count} 기록과 저장된 세션 ${sessions}개가 영구적으로 삭제됩니다.`,

  historyEmptyTitle: '아직 세션이 없습니다',
  historyEmptyHint: '카운터를 초기화하면 세션이 여기에 저장됩니다.',
  sessionRow: (when, count, duration) => `${when} · ${duration} 동안 ${count}`,
  shareCsv: 'CSV 공유',
  runningNow: '세는 중',

  settingsTitle: '설정',
  counting: '세기',
  tapClick: '탭 진동',
  tapClickHint: '셀 때마다 가볍게 진동합니다.',
  keepAwake: '화면 켜짐 유지',
  keepAwakeHint: '카운터를 열어 둔 동안.',
  data: '내 데이터',
  exportAll: '모두 내보내기',
  exportHint: '모든 세션을 스프레드시트용 CSV 파일로 내보냅니다.',
  about: '정보',
  privacy: '개인정보 보호',
  support: '지원',
  terms: '이용 약관',
  footer: '광고도 계정도 없습니다. 오프라인에서도 작동합니다.',
  unreadable: '저장된 데이터를 읽을 수 없습니다. 덮어쓰지 않고 따로 보관했습니다.',
  shareFailed: '파일을 공유할 수 없습니다.',

  csv: {
    counter: '카운터', started: '시작', ended: '종료', count: '숫자', taps: '탭 수', perMinute: '분당',
    status: '상태', running: '진행 중', filed: '저장됨',
  },
};

export default s;
