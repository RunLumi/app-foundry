import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Màu đồng thau', signal: 'Màu đỏ', teal: 'Màu xanh mòng két', cobalt: 'Màu xanh dương', moss: 'Màu xanh lá', plum: 'Màu mận' },

  countersTitle: 'Bộ đếm',
  addCounter: 'Thêm bộ đếm',
  defaultName: 'Bộ đếm',
  emptyTitle: 'Đếm bất cứ thứ gì',
  emptyHint: 'Khách ra vào, vòng chạy, số lần tập, hàng đan. Mỗi lần một chạm.',
  openSettings: 'Cài đặt',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} trên ${goal}`),
  openHint: 'Mở bộ đếm.',
  goalShort: (goal) => `Mục tiêu ${goal}`,

  back: 'Quay lại',
  plateHint: (step) => `Chạm vào bất kỳ đâu để cộng ${step}. Vuốt lên hoặc xuống để đổi số đếm.`,
  minus: (step) => `Trừ đi ${step}`,
  undo: 'Hoàn tác lần chạm cuối',
  edit: 'Sửa bộ đếm',
  history: 'Lịch sử',
  reset: 'Đặt lại',
  resetHint: 'Giữ để đặt lại',
  savedToHistory: 'Đã lưu vào lịch sử',
  undoReset: 'Hoàn tác',
  goalReached: 'Đã đạt mục tiêu',
  pace: (perMinute) => `${perMinute} mỗi phút`,
  lastMinute: (n) => `${n} trong phút vừa qua`,
  sinceLast: (clock) => `Lần chạm cuối ${clock} trước`,
  sessionTime: (clock) => `Phiên ${clock}`,
  notStarted: 'Chạm để bắt đầu đếm',
  atLimit: 'Đây là số đếm cao nhất.',

  editTitle: 'Sửa bộ đếm',
  name: 'Tên',
  step: 'Bước đếm',
  stepSpoken: (n) => `Bước đếm ${n}`,
  goal: 'Mục tiêu',
  noGoal: 'Không mục tiêu',
  goalValue: (n) => `Mục tiêu ${n}`,
  lessGoal: 'Giảm mục tiêu',
  moreGoal: 'Tăng mục tiêu',
  colorLabel: 'Màu sắc',
  save: 'Lưu',
  cancel: 'Hủy',
  deleteCounter: 'Xóa',
  deleteTitle: (name) => `Xóa ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Số đếm ${count} sẽ bị xóa vĩnh viễn.`
      : `Số đếm ${count} và ${sessions} phiên đã lưu sẽ bị xóa vĩnh viễn.`,

  historyEmptyTitle: 'Chưa có phiên nào',
  historyEmptyHint: 'Đặt lại một bộ đếm để lưu phiên vào đây.',
  sessionRow: (when, count, duration) => `${when} · ${count} trong ${duration}`,
  shareCsv: 'Chia sẻ CSV',
  runningNow: 'Đang đếm',

  settingsTitle: 'Cài đặt',
  counting: 'Đếm',
  tapClick: 'Rung khi chạm',
  tapClickHint: 'Rung nhẹ sau mỗi lần đếm.',
  keepAwake: 'Giữ màn hình sáng',
  keepAwakeHint: 'Khi đang mở bộ đếm.',
  data: 'Dữ liệu của bạn',
  exportAll: 'Xuất tất cả',
  exportHint: 'Mọi phiên dưới dạng tệp CSV cho bảng tính.',
  about: 'Giới thiệu',
  privacy: 'Quyền riêng tư',
  support: 'Hỗ trợ',
  terms: 'Điều khoản sử dụng',
  footer: 'Không quảng cáo, không cần tài khoản. Dùng được ngoại tuyến.',
  unreadable: 'Không đọc được dữ liệu đã lưu. Dữ liệu được giữ riêng và không bị ghi đè.',
  shareFailed: 'Không chia sẻ được tệp.',

  csv: {
    counter: 'Bộ đếm', started: 'Bắt đầu', ended: 'Kết thúc', count: 'Số đếm', taps: 'Lần chạm', perMinute: 'Mỗi phút',
    status: 'Trạng thái', running: 'đang đếm', filed: 'đã lưu',
  },
};

export default s;
