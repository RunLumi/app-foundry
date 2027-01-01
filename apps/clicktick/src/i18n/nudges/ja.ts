import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'たまにお知らせしますか？',
  offerBody: 'ご自身のカウントのことだけ、多くても数日に一度。設定でオフにできます。',
  offerYes: '知らせる',
  offerNo: '今はしない',
  section: 'お知らせ',
  turnOn: 'オンにする',
  kind: { open: '途中のカウント', close: '目標まであと少し', rhythm: 'いつもの曜日' },
  kindHint: {
    open: '数日さわっていないカウント。',
    close: 'もうすぐ届く目標。',
    rhythm: 'よく数えている曜日。',
  },
  hour: '時間帯',
  hours: { 9: '朝', 13: '昼', 18: '夕方' },
  lines: {
    open: [
      ['{name}は{count}で停止中', '最後のタップは{day}。続けるか、リセットして記録に。'],
      ['表示はまだ{count}', '{name}は{day}から待っています。リセット長押しで履歴へ。'],
      ['{count}のまま', '{name}、{day}から手つかず。終わりなら記録、まだなら続きを。'],
      ['数字が残っています', '{name}：{count}、{day}から。歯車は平気でも、履歴はどうでしょう。'],
      ['{name}は数え途中', 'ここまで{count}、最後のタップは{day}。続きからどうぞ。'],
      ['{count}で置いたまま', '{day}の{name}です。リセットで時刻ごと保存。何も消えません。'],
    ],
    close: [
      ['あと{left}', '{name}は{goal}のうち{count}。'],
      ['{name}：{count}／{goal}', '最後の{left}がいちばん短いものです。'],
      ['{goal}は目の前', '{name}はあと{left}。'],
      ['バーはほぼ満杯', '{name}、{count}／{goal}。残り{left}。'],
      ['完了まで{left}タップ', '{name}は{count}で停止。目標は{goal}。'],
      ['手が届く：{goal}', '{name}は{count}。残りは{left}。'],
    ],
    rhythm: [
      ['また{day}', '前回の{day}、{name}は{last}でした。'],
      ['今日は{day}', '{name}はいつも今日数えています。前回：{last}。'],
      ['{day}の習慣', '{name}は前回{last}まで。いつでもどうぞ。'],
      ['{name}の予定日', 'よく数えるのは{day}。前回は{last}で終わりました。'],
      ['同じ曜日、新しい数', '前の{day}、{name}は{last}で終了。'],
      ['{day}のカウント', '{name}は前回{last}に届きました。'],
    ],
  },
};

export default n;
