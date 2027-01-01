import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: '真鍮色', signal: '赤', teal: '青緑', cobalt: '青', moss: '緑', plum: 'プラム色' },

  countersTitle: 'カウンター',
  addCounter: 'カウンターを追加',
  defaultName: 'カウンター',
  emptyTitle: '何でも数えよう',
  emptyHint: '来場者、周回、筋トレの回数、編み物の段。1回タップするだけ。',
  openSettings: '設定',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}、${count}` : `${name}、目標${goal}のうち${count}`),
  openHint: 'カウンターを開きます。',
  goalShort: (goal) => `目標 ${goal}`,

  back: '戻る',
  plateHint: (step) => `どこでもタップすると${step}増えます。上下にスワイプしてカウントを変更します。`,
  minus: (step) => `${step}減らす`,
  undo: '直前のタップを取り消す',
  edit: 'カウンターを編集',
  history: '履歴',
  reset: 'リセット',
  resetHint: '長押しでリセット',
  savedToHistory: '履歴に保存しました',
  undoReset: '元に戻す',
  goalReached: '目標達成',
  pace: (perMinute) => `毎分 ${perMinute}`,
  lastMinute: (n) => `直近1分で ${n}`,
  sinceLast: (clock) => `最後のタップから ${clock}`,
  sessionTime: (clock) => `セッション ${clock}`,
  notStarted: 'タップしてカウント開始',
  atLimit: 'これ以上は数えられません。',

  editTitle: 'カウンターを編集',
  name: '名前',
  step: '増分',
  stepSpoken: (n) => `増分 ${n}`,
  goal: '目標',
  noGoal: '目標なし',
  goalValue: (n) => `目標 ${n}`,
  lessGoal: '目標を下げる',
  moreGoal: '目標を上げる',
  colorLabel: 'カラー',
  save: '保存',
  cancel: 'キャンセル',
  deleteCounter: '削除',
  deleteTitle: (name) => `「${name}」を削除しますか？`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `カウント ${count} は完全に削除され、元に戻せません。`
      : `カウント ${count} と保存済みのセッション ${sessions} 件は完全に削除され、元に戻せません。`,

  historyEmptyTitle: 'セッションはまだありません',
  historyEmptyHint: 'カウンターをリセットすると、セッションがここに保存されます。',
  sessionRow: (when, count, duration) => `${when} · ${duration}で ${count}`,
  shareCsv: 'CSVを共有',
  runningNow: 'カウント中',

  settingsTitle: '設定',
  counting: 'カウント',
  tapClick: 'タップ振動',
  tapClickHint: 'カウントするたびに軽く振動します。',
  keepAwake: '画面を常にオン',
  keepAwakeHint: 'カウンターを開いている間。',
  data: 'あなたのデータ',
  exportAll: 'すべて書き出す',
  exportHint: '全セッションを表計算用のCSVファイルにします。',
  about: 'このアプリについて',
  privacy: 'プライバシー',
  support: 'サポート',
  terms: '利用規約',
  footer: '広告もアカウントもなし。オフラインで使えます。',
  unreadable: '保存データを読み込めませんでした。データは別に保管され、上書きされていません。',
  shareFailed: 'ファイルを共有できませんでした。',

  csv: {
    counter: 'カウンター', started: '開始', ended: '終了', count: 'カウント', taps: 'タップ数', perMinute: '毎分',
    status: '状態', running: '計測中', filed: '保存済み',
  },
};

export default s;
