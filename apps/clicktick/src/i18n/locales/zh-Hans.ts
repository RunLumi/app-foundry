import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: '黄铜色', signal: '红色', teal: '青色', cobalt: '蓝色', moss: '绿色', plum: '紫红色' },

  countersTitle: '计数器',
  addCounter: '添加计数器',
  defaultName: '计数器',
  emptyTitle: '什么都能数',
  emptyHint: '进门人数、圈数、次数、行数。轻点一下记一次。',
  openSettings: '设置',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}，${count}` : `${name}，${count}，目标 ${goal}`),
  openHint: '打开计数器。',
  goalShort: (goal) => `目标 ${goal}`,

  back: '返回',
  plateHint: (step) => `轻点任意位置加 ${step}。上下轻扫可更改计数。`,
  minus: (step) => `减 ${step}`,
  undo: '撤销上次点按',
  edit: '编辑计数器',
  history: '历史记录',
  reset: '清零',
  resetHint: '长按清零',
  savedToHistory: '已存入历史记录',
  undoReset: '撤销',
  goalReached: '已达目标',
  pace: (perMinute) => `每分钟 ${perMinute}`,
  lastMinute: (n) => `最近一分钟 ${n}`,
  sinceLast: (clock) => `距上次点按 ${clock}`,
  sessionTime: (clock) => `本次 ${clock}`,
  notStarted: '轻点开始计数',
  atLimit: '已达到最大计数。',

  editTitle: '编辑计数器',
  name: '名称',
  step: '步长',
  stepSpoken: (n) => `步长 ${n}`,
  goal: '目标',
  noGoal: '无目标',
  goalValue: (n) => `目标 ${n}`,
  lessGoal: '调低目标',
  moreGoal: '调高目标',
  colorLabel: '颜色',
  save: '存储',
  cancel: '取消',
  deleteCounter: '删除',
  deleteTitle: (name) => `删除“${name}”？`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `当前计数 ${count} 将被永久删除。`
      : `当前计数 ${count} 和 ${sessions} 条已存记录将被永久删除。`,

  historyEmptyTitle: '暂无记录',
  historyEmptyHint: '将计数器清零，本次记录就会保存在这里。',
  sessionRow: (when, count, duration) => `${when} · ${count} 次，用时 ${duration}`,
  shareCsv: '分享 CSV',
  runningNow: '正在计数',

  settingsTitle: '设置',
  counting: '计数',
  tapClick: '点按振动',
  tapClickHint: '每次计数时轻微振动。',
  keepAwake: '屏幕常亮',
  keepAwakeHint: '打开计数器时生效。',
  data: '你的数据',
  exportAll: '全部导出',
  exportHint: '将所有记录导出为 CSV 文件，可用电子表格打开。',
  about: '关于',
  privacy: '隐私',
  support: '支持',
  terms: '使用条款',
  footer: '无广告，无需账户。可离线使用。',
  unreadable: '无法读取已存数据。原数据已单独保留，未被覆盖。',
  shareFailed: '无法分享该文件。',

  csv: {
    counter: '计数器', started: '开始时间', ended: '结束时间', count: '计数', taps: '点按次数', perMinute: '每分钟',
    status: '状态', running: '进行中', filed: '已保存',
  },
};

export default s;
