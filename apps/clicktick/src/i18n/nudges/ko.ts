import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: '가끔 알려 드릴까요?',
  offerBody: '내 카운트에 관한 것만, 많아야 며칠에 한 번. 설정에서 끌 수 있습니다.',
  offerYes: '알림 받기',
  offerNo: '나중에',
  section: '알림',
  turnOn: '켜기',
  kind: { open: '멈춘 카운트', close: '목표 근접', rhythm: '자주 세는 요일' },
  kindHint: {
    open: '며칠째 손대지 않은 카운트.',
    close: '거의 다 채운 목표.',
    rhythm: '주로 카운트하는 요일.',
  },
  hour: '시간대',
  hours: { 9: '아침', 13: '점심', 18: '저녁' },
  lines: {
    open: [
      ['{name}: {count}에서 정지', '마지막 탭은 {day}. 이어서 세거나, 초기화해 기록으로 남기세요.'],
      ['숫자는 아직 {count}', '{name}, {day}부터 대기 중. 초기화를 길게 누르면 기록에 들어갑니다.'],
      ['{count}, 그대로입니다', '{name}, {day} 이후 변동 없음. 끝났으면 기록하고, 아니면 계속.'],
      ['카운터에 남은 숫자', '{name}: {day}부터 {count}. 숫자 바퀴는 괜찮지만, 기록은 아닐 수도.'],
      ['{name}, 세는 중', '지금까지 {count}, 마지막 탭은 {day}. 멈춘 곳에서 이어 가세요.'],
      ['{count}에 멈춤', '{day}의 {name}입니다. 초기화하면 시각과 함께 저장되고, 사라지는 건 없습니다.'],
    ],
    close: [
      ['앞으로 {left}', '{name}: 목표 {goal} 중 {count}.'],
      ['{name}: {count} / {goal}', '남은 {left}, 마지막은 짧은 법입니다.'],
      ['{goal}까지 곧', '{name}: 남은 수 {left}.'],
      ['거의 가득 찼습니다', '{name}, {goal} 중 {count}. 남은 수 {left}.'],
      ['완료까지 {left}번', '{name}: 지금 {count}. 목표는 {goal}.'],
      ['손 닿는 거리: {goal}', '{name}: 현재 {count}. 남은 수 {left}.'],
    ],
    rhythm: [
      ['다시 {day}', '지난 {day}의 {name} 카운트: {last}.'],
      ['오늘은 {day}', '{name}, 보통 오늘 세는 항목입니다. 지난번: {last}.'],
      ['{day}의 습관', '{name}: 지난번 기록 {last}. 준비되면 시작하세요.'],
      ['{name}, 예정대로', '{day}에 가장 자주 세는 항목. 지난번은 {last}에서 끝났습니다.'],
      ['같은 요일, 새 집계', '지난 {day}, {name}: {last}.'],
      ['{day} 카운트', '{name}: 지난번 {last}.'],
    ],
  },
};

export default n;
