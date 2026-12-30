import type { Strings } from '../types.ts';

const s: Strings = {
  areas: ['Cổ', 'Vai', 'Bàn tay', 'Mắt', 'Lưng', 'Cổ chân'],
  moves: [
    {
      title: 'Xoay đầu nhẹ nhàng',
      detail: 'Giữ vai thả thấp. Quay đầu sang trái một chút, về giữa, rồi thử sang phải.',
    },
    {
      title: 'Nghiêng tai về vai',
      detail:
        'Ngồi thẳng. Để một bên tai ngả dần về phía vai, về giữa, rồi đổi bên. Giữ cả hai vai thả thấp.',
    },
    {
      title: 'Mở rộng ngực',
      detail: 'Ngồi thẳng, thả lỏng tay. Nhẹ nhàng đưa vai ra sau và xuống, rồi thả ra.',
    },
    {
      title: 'Xoay vai chậm rãi',
      detail: 'Nhún vai về phía tai, xoay ra sau, rồi thả xuống. Giữ vòng xoay nhỏ và đều.',
    },
    {
      title: 'Duỗi bàn tay',
      detail: 'Thả lỏng cổ tay. Từ từ xòe các ngón, rồi để chúng co nhẹ trở lại.',
    },
    {
      title: 'Lật lòng bàn tay',
      detail: 'Đặt cẳng tay lên đùi. Từ từ ngửa lòng bàn tay lên, rồi úp xuống. Giữ cổ tay mềm.',
    },
    {
      title: 'Nhìn ra xa',
      detail:
        'Nhìn qua màn hình đến một vật ở xa. Chớp mắt tự nhiên. Tiếp tục nhìn đến nhắc tiếp theo.',
    },
    {
      title: 'Đảo mắt một vòng chậm',
      detail: 'Giữ yên đầu. Đảo mắt theo một vòng rộng và chậm, chớp mắt, rồi đảo chiều ngược lại.',
    },
    {
      title: 'Xoay người trên ghế',
      detail: 'Khoanh tay lỏng. Giữ yên hông, xoay thân trên mỗi bên một chút rồi trở về giữa.',
    },
    {
      title: 'Vươn sang bên',
      detail:
        'Nâng một tay, nhẹ nhàng vươn lên và qua đầu. Giữ cả hai bên hông trên ghế. Hạ tay rồi đổi bên.',
    },
    {
      title: 'Duỗi và gập bàn chân',
      detail: 'Vịn mặt ghế. Duỗi nhẹ một chân, hướng mũi chân ra xa, rồi kéo về. Đổi chân.',
    },
    {
      title: 'Nhón gót và mũi chân',
      detail:
        'Đặt bàn chân phẳng ngay dưới gối. Nhấc hai gót, hạ xuống, rồi nhấc mũi chân. Làm chậm rãi.',
    },
  ],
  cues: {
    'Turn left': 'Quay trái',
    'Turn right': 'Quay phải',
    'Tilt left': 'Nghiêng trái',
    'Tilt right': 'Nghiêng phải',
    'Reach left': 'Vươn sang trái',
    'Reach right': 'Vươn sang phải',
    Hold: 'Giữ',
    'Back to center': 'Về giữa',
    'Back and down': 'Ra sau, xuống',
    Release: 'Thả ra',
    Rest: 'Nghỉ',
    Lift: 'Nâng lên',
    'Roll back': 'Xoay ra sau',
    'Let them drop': 'Thả xuống',
    Settle: 'Thả lỏng',
    'Open wide': 'Xòe rộng',
    'Curl loosely': 'Co nhẹ',
    'Palms up': 'Ngửa tay',
    'Palms down': 'Úp tay',
    'Look far away': 'Nhìn xa',
    Blink: 'Chớp mắt',
    'Circle slowly': 'Xoay chậm',
    'Circle back': 'Xoay ngược',
    'Lower the arm': 'Hạ tay',
    'Point your toes': 'Duỗi mũi chân',
    'Draw them back': 'Kéo về',
    'Switch feet': 'Đổi chân',
    'Heels up': 'Nhấc gót',
    Lower: 'Hạ xuống',
    'Toes up': 'Nhấc mũi chân',
  },

  reminders: 'Lời nhắc',
  cancel: 'Hủy',
  home: 'Trang chủ',

  temporaryMode: 'Chế độ tạm thời. Không thể lưu và dùng lời nhắc.',
  storageUnavailable: 'Thay đổi chỉ là tạm thời. Không dùng được bộ nhớ thiết bị.',
  checkNotifications: 'Hãy kiểm tra cài đặt thông báo.',
  remindersBlocked:
    'Lời nhắc đang bị chặn. Cho phép thông báo trong cài đặt hệ thống hoặc lưu khi đã tắt lời nhắc.',
  checkSystemNotifications: 'Kiểm tra cài đặt thông báo của hệ thống rồi thử lại.',
  allowOrTurnOff: 'Cho phép thông báo trong cài đặt hệ thống, hoặc tắt lời nhắc.',
  couldNotSchedule: 'Không lên lịch được lời nhắc. Hãy thử lại.',
  systemSettings: 'Mở cài đặt',

  updatingSchedule: 'Đang cập nhật lịch…',
  scheduleUnconfirmed: 'Chưa xác nhận lịch',
  remindersOff: 'Đã tắt lời nhắc',
  nextBreak: (when) => `Lần nghỉ tới · ${when}`,
  noBreaksInWindow: 'Không có lần nghỉ trong khung giờ này',

  breakReady: 'Đến giờ nghỉ tiếp theo rồi.',
  breaksTodayMicro: (n) => `${n} lần nghỉ hôm nay`,
  takeABreather: 'Nghỉ lấy hơi nào.',
  movesCount: (n) => `${n} × 30 giây`,
  sec30: '30 giây',
  min1: '1 phút',
  min3: '3 phút',
  startBreak: 'Bắt đầu nghỉ',
  startBreakSpoken: 'Bắt đầu một lần nghỉ ngồi có hướng dẫn',
  safetyHome:
    'Dùng ghế chắc chắn, không có bánh xe. Cử động nhẹ nhàng và dừng lại nếu thấy đau hoặc chóng mặt.',
  startWith: 'Bắt đầu với',
  rotate: 'Luân phiên',
  quietUntil: (when) => `Yên lặng đến ${when}`,
  meetingComingUp: 'Sắp họp à?',
  resumeSchedule: 'Tiếp tục lịch',
  pauseMinutes: (m) => `Dừng ${m}p`,
  pauseMinutesSpoken: (m) => `Tạm dừng lời nhắc trong ${m} phút`,
  doneForToday: 'Xong hôm nay',
  setWorkHours: 'Đặt giờ làm',
  browseGuides: 'Xem bài tập',
  browseGuidesSpoken: 'Hiện cả mười hai động tác ngồi',
  browserTrial:
    'Bản dùng thử trên trình duyệt · Lời nhắc chỉ hiện khi trang này đang mở và hiển thị.',

  seatedGuides: 'Bài tập ngồi',
  guidesIntro:
    'Đặt chân có điểm tựa. Thở bình thường và cử động trong tầm thoải mái. Chỉ làm những động tác bạn thấy dễ chịu. Nếu bạn có hạn chế nào, hãy hỏi bác sĩ.',
  chooseArea: (area) => `Chọn ${area.toLocaleLowerCase('vi')}`,
  chooseAreaSpoken: (area) => `Bắt đầu lần nghỉ với vùng ${area.toLocaleLowerCase('vi')}`,

  secondsLeft: (n) => `Còn ${n} giây cho động tác này`,
  sec: 'giây',
  paused: 'Tạm dừng',
  now: 'Lúc này',
  restWhenYouLike: 'Nghỉ khi bạn muốn',
  nextMove: (title) => `Tiếp theo · ${title}`,
  lastMovement: 'Động tác cuối',
  resume: 'Tiếp tục',
  pause: 'Tạm dừng',
  swapMove: 'Đổi động tác',
  endEarly: 'Kết thúc sớm',
  stopIfUncomfortable: 'Dừng lại nếu khó chịu. Nghỉ bất cứ khi nào bạn muốn.',
  moveOf: (n, count) => `Động tác ${n} trên ${count}`,
  moveAnnouncement: (n, count, title) => `Động tác ${n} trên ${count}: ${title}`,

  breakComplete: 'Nghỉ xong.',
  breaksTodayCount: () => 'lần nghỉ hôm nay',
  done: 'Xong',
  doneSpoken: 'Trở về màn hình chính',

  lastSevenDays: 'Bảy ngày qua',
  daysWithABreak: (n) => `${n} ngày có nghỉ`,
  dayBreaks: (day, n) => `${day}, ${n} lần nghỉ`,

  yourWorkday: 'Ngày làm việc',
  settingsIntroWeb:
    'Bản dùng thử trên trình duyệt. Giữ tab này hiển thị để nhận lời nhắc trong trang.',
  settingsIntro:
    'Lời nhắc nhẹ nhàng ngay trên máy. Không truy cập lịch. Chúng tôi chỉ xin quyền thông báo khi bạn lưu với lời nhắc đang bật.',
  remindersOn: 'Bật nhắc',
  off: 'Tắt',
  workDays: 'Ngày làm',
  from: (time) => `Từ ${time}`,
  until: (time) => `Đến ${time}`,
  later: 'Muộn hơn',
  earlier: 'Sớm hơn',
  startLater: 'Bắt đầu muộn hơn một giờ',
  startEarlier: 'Bắt đầu sớm hơn một giờ',
  endLater: 'Kết thúc muộn hơn một giờ',
  endEarlier: 'Kết thúc sớm hơn một giờ',
  remindEvery: 'Nhắc mỗi · phút',
  lunchMuted: 'Trưa yên · 12–13',
  muteLunch: 'Tắt nhắc trưa · 12–13',
  scheduleNote:
    'Lời nhắc đầu tiên đến sau một khoảng kể từ khi bắt đầu làm. Giờ kết thúc không nhắc. Mở ứng dụng hằng tuần và sau khi đi xa để làm mới tối đa 48 lời nhắc sắp tới.',
  comingUp: 'Sắp tới',
  noUpcoming: 'Chọn một ngày và đặt khung giờ làm dài hơn.',
  tapsOn: 'Rung nhẹ: bật',
  tapsOff: 'Rung nhẹ: tắt',
  tapsOnSpoken: 'Đang bật rung nhẹ giữa các động tác',
  tapsOffSpoken: 'Đang tắt rung nhẹ giữa các động tác',
  saveSchedule: 'Lưu lịch',
  updatingReminders: 'Đang cập nhật lời nhắc…',
  onThisDevice: 'Trên thiết bị này',
  storedNote:
    'Chỉ cài đặt của bạn và 500 thời điểm hoàn thành gần nhất được lưu trên thiết bị này. Không cần tài khoản.',
  statsNote:
    ' Số liệu sử dụng ẩn danh (số lần mở ứng dụng, thời lượng phiên, số lần dùng tính năng) được gửi đến máy chủ riêng của chúng tôi và luôn bật cho đến khi bạn tắt ở bên dưới.',
  privacyPolicy: 'Quyền riêng tư',
  privacyPolicySpoken: 'Mở chính sách quyền riêng tư của DeskBreak trong trình duyệt',
  couldNotOpenPrivacy: 'Không mở được chính sách quyền riêng tư.',
  shareHistory: 'Gửi lịch sử',
  shareHistorySpoken: 'Chia sẻ các thời điểm hoàn thành dưới dạng văn bản CSV',
  couldNotShare: 'Không chia sẻ được lịch sử.',
  clearHistory: 'Xóa lịch sử',
  clearTitle: 'Xóa lịch sử nghỉ?',
  clearMessage: (n) =>
    `Thao tác này xóa ${n} thời điểm nghỉ đã lưu khỏi thiết bị. Cài đặt vẫn giữ.`,
  clearConfirm: 'Xóa',
  undoClear: 'Hoàn tác xóa',
  undoClearSpoken: 'Khôi phục lịch sử nghỉ bạn vừa xóa',
  historyCleared: 'Đã xóa lịch sử.',

  channelName: 'Nhắc nghỉ tại bàn nhẹ nhàng',
  notificationTitle: 'Rời màn hình một chút',
  notificationBody: 'Sẵn sàng nghỉ ngồi một lát chưa? Mở DeskBreak khi bạn thấy tiện.',
};

export default s;
