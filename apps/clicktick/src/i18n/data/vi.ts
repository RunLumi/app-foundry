import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Sao lưu',
  backupHint: 'Mọi bộ đếm và lịch sử trong một tệp do bạn giữ.',
  restore: 'Khôi phục',
  restoreHint: 'Thay dữ liệu hiện có bằng tệp sao lưu.',
  restoreTitle: (counters, sessions) =>
    `Khôi phục ${counters} bộ đếm và ${sessions} phiên?`,
  restoreMessage: 'Mọi dữ liệu hiện có trên điện thoại này sẽ bị thay thế. Một bản sao được giữ lại trên điện thoại.',
  restoreConfirm: 'Thay thế',
  restoreBad: 'Tệp này không phải bản sao lưu Clicktick hoặc đã bị hỏng. Không có gì thay đổi.',
  restoreDone: 'Đã khôi phục bản sao lưu.',
};

export default d;
