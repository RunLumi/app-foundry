import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: '偶尔提醒你一下？',
  offerBody: '只说你自己的计数，最多几天一次。可在“设置”中关闭。',
  offerYes: '提醒我',
  offerNo: '暂不',
  section: '提醒',
  turnOn: '开启',
  kind: { open: '未结束的计数', close: '目标在望', rhythm: '常用日' },
  kindHint: {
    open: '几天没动过的计数。',
    close: '快要达成的目标。',
    rhythm: '你通常计数的那一天。',
  },
  hour: '时间段',
  hours: { 9: '早上', 13: '中午', 18: '晚上' },
  lines: {
    open: [
      ['{name}停在{count}', '最后一次点按：{day}。继续数，或清零归档。'],
      ['还停在{count}', '{name}从{day}等到现在。长按一次清零，即可存入历史。'],
      ['{count}，纹丝不动', '{name}自{day}起没再动过。数完了就归档，没数完就接着数。'],
      ['计数器上还有数', '{name}：{count}，始于{day}。数字轮不介意，你的历史记录或许介意。'],
      ['{name}数到一半', '目前{count}，最后点按是{day}。从这里接着数。'],
      ['留在了{count}', '那是{day}的{name}。清零会连同时间一起归档，什么都不会丢。'],
    ],
    close: [
      ['还差{left}', '{name}：{count}／{goal}。'],
      ['{name}：{count}／{goal}', '最后这{left}下最短。'],
      ['接近{goal}', '{name}还需{left}。'],
      ['进度条快满了', '{name}，{goal}中的{count}。剩{left}。'],
      ['再点{left}下完成', '{name}停在{count}，目标是{goal}。'],
      ['触手可及：{goal}', '{name}已有{count}，余下{left}。'],
    ],
    rhythm: [
      ['又到{day}', '上一个{day}，{name}数到{last}。'],
      ['今天是{day}', '{name}通常在今天计数。上次：{last}。'],
      ['{day}的习惯', '{name}上次到了{last}。准备好就开始。'],
      ['{name}，照常进行', '你多在{day}数它。上一次停在{last}。'],
      ['同一天，新计数', '上个{day}，{name}停在{last}。'],
      ['你的{day}计数', '{name}上次到了{last}。'],
    ],
  },
};

export default n;
