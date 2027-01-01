import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Thỉnh thoảng nhắc bạn nhé?',
  offerBody: 'Chỉ về số đếm của chính bạn, nhiều nhất vài ngày một lần. Tắt trong Cài đặt.',
  offerYes: 'Nhắc tôi',
  offerNo: 'Để sau',
  section: 'Lời nhắc',
  turnOn: 'Bật',
  kind: { open: 'Số đếm còn dở', close: 'Sắp đạt mục tiêu', rhythm: 'Ngày quen đếm' },
  kindHint: {
    open: 'Một số đếm vài ngày chưa đụng tới.',
    close: 'Một mục tiêu gần đạt.',
    rhythm: 'Thứ trong tuần bạn hay đếm.',
  },
  hour: 'Thời điểm',
  hours: { 9: 'Sáng', 13: 'Trưa', 18: 'Tối' },
  lines: {
    open: [
      ['{name} dừng ở {count}', 'Lần bấm cuối: {day}. Đếm tiếp, hoặc đặt lại để lưu.'],
      ['Vẫn đang là {count}', '{name} đợi từ {day}. Giữ nút Đặt lại một lần là vào lịch sử.'],
      ['{count} và đứng yên', '{name}, chưa đụng tới từ {day}. Xong rồi thì lưu. Chưa thì đếm tiếp.'],
      ['Còn một số trên máy đếm', '{name}: {count}, từ {day}. Bánh số không phiền. Lịch sử của bạn thì có thể.'],
      ['{name} đang đếm dở', 'Đã được {count}, lần bấm cuối {day}. Tiếp tục từ chỗ đó.'],
      ['Bỏ lại ở {count}', 'Đó là {name} hôm {day}. Đặt lại sẽ lưu kèm giờ; không mất gì cả.'],
    ],
    close: [
      ['Còn {left}', '{name} đang ở {count} trên {goal}.'],
      ['{name}: {count} trên {goal}', '{left} lần cuối bao giờ cũng ngắn nhất.'],
      ['Gần tới {goal}', '{name} cần thêm {left}.'],
      ['Thanh sắp đầy', '{name}, {count} trên {goal}. Còn {left}.'],
      ['Còn {left} lần bấm', '{name} dừng ở {count}. Mục tiêu là {goal}.'],
      ['Trong tầm tay: {goal}', '{name} có {count}. Vậy còn {left}.'],
    ],
    rhythm: [
      ['Lại đến {day}', '{day} trước, {name} đếm được {last}.'],
      ['Hôm nay là {day}', '{name} thường được đếm hôm nay. Lần trước: {last}.'],
      ['Thói quen {day}', '{name} lần trước đạt {last}. Bắt đầu khi bạn sẵn sàng.'],
      ['{name}, đúng lịch', 'Bạn hay đếm mục này vào {day}. Lần trước kết thúc ở {last}.'],
      ['Cùng thứ, số đếm mới', '{day} trước, {name} dừng ở {last}.'],
      ['Số đếm {day}', '{name} lần gần nhất đạt {last}.'],
    ],
  },
};

export default n;
