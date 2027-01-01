import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: '백업',
  backupHint: '모든 카운터와 기록을 직접 보관하는 파일 하나에 담습니다.',
  restore: '복원',
  restoreHint: '여기 있는 내용을 백업 파일로 바꿉니다.',
  restoreTitle: (counters, sessions) =>
    `카운터 ${counters}개와 세션 ${sessions}개를 복원할까요?`,
  restoreMessage: '지금 이 휴대전화에 있는 모든 내용이 바뀝니다. 기존 내용의 사본은 휴대전화에 보관됩니다.',
  restoreConfirm: '바꾸기',
  restoreBad: '이 파일은 Clicktick 백업이 아니거나 손상되었습니다. 아무것도 변경되지 않았습니다.',
  restoreDone: '백업을 복원했습니다.',
};

export default d;
