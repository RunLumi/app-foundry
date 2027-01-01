import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: '偶爾提醒你一下？',
  offerBody: '只談你自己的計數，最多幾天一次。可在「設定」中關閉。',
  offerYes: '提醒我',
  offerNo: '先不要',
  section: '提醒',
  turnOn: '開啟',
  kind: { open: '未結束的計數', close: '目標在望', rhythm: '慣用日' },
  kindHint: {
    open: '幾天沒動過的計數。',
    close: '快要達成的目標。',
    rhythm: '你通常計數的那一天。',
  },
  hour: '時段',
  hours: { 9: '早上', 13: '中午', 18: '晚上' },
  lines: {
    open: [
      ['{name}停在{count}', '最後一次點按：{day}。繼續數，或歸零存檔。'],
      ['還停在{count}', '{name}從{day}等到現在。長按一次歸零，就會存進紀錄。'],
      ['{count}，文風不動', '{name}自{day}起沒再動過。數完了就存檔，還沒就接著數。'],
      ['計數器上還有數字', '{name}：{count}，從{day}開始。數字輪不在意，你的紀錄也許在意。'],
      ['{name}數到一半', '目前{count}，最後點按是{day}。從這裡接著數。'],
      ['留在了{count}', '那是{day}的{name}。歸零會連同時間一起存檔，什麼都不會遺失。'],
    ],
    close: [
      ['還差{left}', '{name}：{count}／{goal}。'],
      ['{name}：{count}／{goal}', '最後這{left}下最短。'],
      ['接近{goal}', '{name}還需要{left}。'],
      ['進度條快滿了', '{name}，{goal}之中的{count}。剩{left}。'],
      ['再點{left}下完成', '{name}停在{count}，目標是{goal}。'],
      ['伸手可及：{goal}', '{name}已有{count}，剩下{left}。'],
    ],
    rhythm: [
      ['又到{day}', '上一個{day}，{name}數到{last}。'],
      ['今天是{day}', '{name}通常在今天計數。上次：{last}。'],
      ['{day}的習慣', '{name}上次到了{last}。準備好就開始。'],
      ['{name}，照表進行', '你多半在{day}數它。上一次停在{last}。'],
      ['同一天，新計數', '上個{day}，{name}停在{last}。'],
      ['你的{day}計數', '{name}上次到了{last}。'],
    ],
  },
};

export default n;
