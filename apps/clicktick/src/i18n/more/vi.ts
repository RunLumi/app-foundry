import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `Cộng ${step} vào ${name}`,
  best: (count) => `Cao nhất ${count}`,
  average: (count) => `Trung bình ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions} phiên gần nhất. Cao nhất ${best}, trung bình ${average}.`,
  backupNever: 'Chưa có tệp sao lưu',
  backupAge: (days) =>
    days === 0 ? 'Đã tạo tệp sao lưu hôm nay' : days === 1 ? 'Đã tạo tệp sao lưu hôm qua' : `Đã tạo tệp sao lưu ${days} ngày trước`,
};

export default m;
