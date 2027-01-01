import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: '黃銅色', signal: '紅色', teal: '藍綠色', cobalt: '藍色', moss: '綠色', plum: '梅紫色' },

  countersTitle: '計數器',
  addCounter: '新增計數器',
  defaultName: '計數器',
  emptyTitle: '什麼都能數',
  emptyHint: '進門人數、圈數、次數、排數。點一下記一次。',
  openSettings: '設定',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}，${count}` : `${name}，${count}，目標 ${goal}`),
  openHint: '打開計數器。',
  goalShort: (goal) => `目標 ${goal}`,

  back: '返回',
  plateHint: (step) => `點一下任意位置即可加 ${step}。向上或向下滑動可更改計數。`,
  minus: (step) => `減 ${step}`,
  undo: '還原上一次點按',
  edit: '編輯計數器',
  history: '歷史紀錄',
  reset: '歸零',
  resetHint: '按住即可歸零',
  savedToHistory: '已存入歷史紀錄',
  undoReset: '還原',
  goalReached: '已達成目標',
  pace: (perMinute) => `每分鐘 ${perMinute}`,
  lastMinute: (n) => `最近一分鐘 ${n}`,
  sinceLast: (clock) => `距上次點按 ${clock}`,
  sessionTime: (clock) => `本次 ${clock}`,
  notStarted: '點一下開始計數',
  atLimit: '已達到計數上限。',

  editTitle: '編輯計數器',
  name: '名稱',
  step: '級距',
  stepSpoken: (n) => `級距 ${n}`,
  goal: '目標',
  noGoal: '不設目標',
  goalValue: (n) => `目標 ${n}`,
  lessGoal: '調低目標',
  moreGoal: '調高目標',
  colorLabel: '顏色',
  save: '儲存',
  cancel: '取消',
  deleteCounter: '刪除',
  deleteTitle: (name) => `要刪除「${name}」嗎？`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `目前的計數 ${count} 將永久刪除。`
      : `目前的計數 ${count} 和 ${sessions} 筆已儲存的紀錄將永久刪除。`,

  historyEmptyTitle: '尚無紀錄',
  historyEmptyHint: '將計數器歸零，本次紀錄就會儲存在這裡。',
  sessionRow: (when, count, duration) => `${when} · ${count} 次，歷時 ${duration}`,
  shareCsv: '分享 CSV',
  runningNow: '正在計數',

  settingsTitle: '設定',
  counting: '計數',
  tapClick: '點按震動',
  tapClickHint: '每次計數時輕微震動。',
  keepAwake: '螢幕保持開啟',
  keepAwakeHint: '打開計數器時生效。',
  data: '你的資料',
  exportAll: '全部匯出',
  exportHint: '將所有紀錄匯出為 CSV 檔案，可用試算表開啟。',
  about: '關於',
  privacy: '隱私權',
  support: '支援',
  terms: '使用條款',
  footer: '沒有廣告，免帳號。可離線使用。',
  unreadable: '無法讀取已儲存的資料。原資料已另行保留，未被覆寫。',
  shareFailed: '無法分享檔案。',

  csv: {
    counter: '計數器', started: '開始時間', ended: '結束時間', count: '計數', taps: '點按次數', perMinute: '每分鐘',
    status: '狀態', running: '進行中', filed: '已儲存',
  },
};

export default s;
