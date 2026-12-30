import type { Strings } from '../types.ts';

const s: Strings = {
  areas: ['Leher', 'Bahu', 'Tangan', 'Mata', 'Punggung', 'Pergelangan kaki'],
  moves: [
    {
      title: 'Toleh perlahan',
      detail:
        'Jaga bahu tetap rendah. Tolehkan kepala sedikit ke kiri, kembali ke tengah, lalu coba ke kanan.',
    },
    {
      title: 'Telinga ke bahu',
      detail:
        'Duduk tegak. Biarkan satu telinga mendekati bahunya, kembali ke tengah, lalu ganti sisi. Jaga kedua bahu tetap rendah.',
    },
    {
      title: 'Buka dada',
      detail:
        'Duduk tegak dengan lengan rileks. Tarik bahu pelan ke belakang dan ke bawah, lalu lepaskan.',
    },
    {
      title: 'Putaran bahu lambat',
      detail:
        'Angkat bahu ke arah telinga, putar ke belakang, lalu turunkan. Buat lingkaran kecil dan halus.',
    },
    {
      title: 'Buka telapak tangan',
      detail: 'Rilekskan pergelangan tangan. Buka jari perlahan, lalu biarkan menekuk santai lagi.',
    },
    {
      title: 'Balik telapak',
      detail:
        'Letakkan lengan bawah di paha. Perlahan balik telapak ke atas, lalu ke bawah. Jaga pergelangan tetap lemas.',
    },
    {
      title: 'Pandang ke kejauhan',
      detail:
        'Lihat melewati layar ke sesuatu yang jauh. Berkedip seperti biasa. Terus pandang sampai aba-aba berikutnya.',
    },
    {
      title: 'Buat lingkaran pelan',
      detail:
        'Jaga kepala tetap diam. Buat lingkaran lebar dan pelan dengan mata, berkedip, lalu putar ke arah sebaliknya.',
    },
    {
      title: 'Putar di kursi',
      detail:
        'Silangkan lengan dengan santai. Jaga pinggul tetap diam dan putar tubuh bagian atas sedikit ke tiap sisi, lalu kembali ke tengah.',
    },
    {
      title: 'Raih ke samping',
      detail:
        'Angkat satu lengan dan raih pelan ke atas lalu ke samping. Jaga kedua pinggul tetap di dudukan. Turunkan, lalu ganti sisi.',
    },
    {
      title: 'Luruskan dan tekuk',
      detail:
        'Pegang dudukan kursi. Julurkan satu kaki sedikit, arahkan jari kaki menjauh, lalu tarik kembali. Ganti kaki.',
    },
    {
      title: 'Angkat tumit dan jari',
      detail:
        'Telapak kaki rata di bawah lutut. Angkat kedua tumit, turunkan, lalu angkat jari kaki. Lakukan pelan-pelan.',
    },
  ],
  cues: {
    'Turn left': 'Toleh kiri',
    'Turn right': 'Toleh kanan',
    'Tilt left': 'Miring kiri',
    'Tilt right': 'Miring kanan',
    'Reach left': 'Raih kiri',
    'Reach right': 'Raih kanan',
    Hold: 'Tahan',
    'Back to center': 'Kembali ke tengah',
    'Back and down': 'Belakang dan bawah',
    Release: 'Lepaskan',
    Rest: 'Istirahat',
    Lift: 'Angkat',
    'Roll back': 'Putar ke belakang',
    'Let them drop': 'Turunkan santai',
    Settle: 'Tenangkan diri',
    'Open wide': 'Buka lebar',
    'Curl loosely': 'Tekuk santai',
    'Palms up': 'Telapak ke atas',
    'Palms down': 'Telapak ke bawah',
    'Look far away': 'Pandang jauh',
    Blink: 'Berkedip',
    'Circle slowly': 'Putar pelan',
    'Circle back': 'Putar balik',
    'Lower the arm': 'Turunkan lengan',
    'Point your toes': 'Luruskan jari kaki',
    'Draw them back': 'Tarik kembali',
    'Switch feet': 'Ganti kaki',
    'Heels up': 'Tumit naik',
    Lower: 'Turunkan',
    'Toes up': 'Jari kaki naik',
  },

  reminders: 'Pengingat',
  cancel: 'Batal',
  home: 'Beranda',

  temporaryMode: 'Mode sementara. Penyimpanan dan pengingat tidak tersedia.',
  storageUnavailable: 'Perubahan bersifat sementara. Penyimpanan perangkat tidak tersedia.',
  checkNotifications: 'Periksa pengaturan notifikasi.',
  remindersBlocked:
    'Pengingat diblokir. Izinkan notifikasi di pengaturan sistem atau simpan dengan pengingat nonaktif.',
  checkSystemNotifications: 'Periksa pengaturan notifikasi sistem, lalu coba lagi.',
  allowOrTurnOff: 'Izinkan notifikasi di pengaturan sistem, atau matikan pengingat.',
  couldNotSchedule: 'Pengingat tidak dapat dijadwalkan. Coba lagi.',
  systemSettings: 'Pengaturan sistem',

  updatingSchedule: 'Memperbarui jadwal…',
  scheduleUnconfirmed: 'Jadwal belum dikonfirmasi',
  remindersOff: 'Pengingat nonaktif',
  nextBreak: (when) => `Jeda berikutnya · ${when}`,
  noBreaksInWindow: 'Tidak ada jeda di rentang ini',

  breakReady: 'Waktunya jeda berikutnya.',
  breaksTodayMicro: (n) => `${n} jeda hari ini`,
  takeABreather: 'Ambil napas sejenak.',
  movesCount: (n) => `${n} × 30 dtk`,
  sec30: '30 dtk',
  min1: '1 mnt',
  min3: '3 mnt',
  startBreak: 'Mulai jeda',
  startBreakSpoken: 'Memulai jeda duduk terpandu',
  safetyHome:
    'Gunakan kursi yang stabil dan tidak beroda. Bergeraklah dengan lembut dan berhenti jika terasa nyeri atau pusing.',
  startWith: 'Mulai dengan',
  rotate: 'Bergiliran',
  quietUntil: (when) => `Senyap sampai ${when}`,
  meetingComingUp: 'Sebentar lagi rapat?',
  resumeSchedule: 'Lanjutkan jadwal',
  pauseMinutes: (m) => `Tunda ${m} mnt`,
  pauseMinutesSpoken: (m) => `Tunda pengingat selama ${m} menit`,
  doneForToday: 'Cukup hari ini',
  setWorkHours: 'Atur jam kerja',
  browseGuides: 'Lihat panduan',
  browseGuidesSpoken: 'Menampilkan kedua belas gerakan duduk',
  browserTrial: 'Uji coba peramban · Pengingat hanya muncul saat halaman ini terbuka dan terlihat.',

  seatedGuides: 'Panduan duduk',
  guidesIntro:
    'Kaki tertopang. Bernapaslah seperti biasa dan tetap dalam jangkauan yang mudah. Lakukan hanya gerakan yang terasa nyaman. Jika Anda punya keterbatasan, tanyakan kepada tenaga medis.',
  chooseArea: (area) => `Pilih ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Mulai jeda dengan ${area.toLowerCase()}`,

  secondsLeft: (n) => `${n} detik tersisa untuk gerakan ini`,
  sec: 'dtk',
  paused: 'Dijeda',
  now: 'Sekarang',
  restWhenYouLike: 'Istirahat kapan saja',
  nextMove: (title) => `Berikutnya · ${title}`,
  lastMovement: 'Gerakan terakhir',
  resume: 'Lanjutkan',
  pause: 'Jeda',
  swapMove: 'Ganti gerakan',
  endEarly: 'Akhiri sekarang',
  stopIfUncomfortable: 'Berhenti jika tidak nyaman. Istirahat kapan saja.',
  moveOf: (n, total) => `Gerakan ${n} dari ${total}`,
  moveAnnouncement: (n, total, title) => `Gerakan ${n} dari ${total}: ${title}`,

  breakComplete: 'Jeda selesai.',
  breaksTodayCount: () => 'jeda hari ini',
  done: 'Selesai',
  doneSpoken: 'Kembali ke layar beranda',

  lastSevenDays: 'Tujuh hari terakhir',
  daysWithABreak: (n) => `${n} hari dengan jeda`,
  dayBreaks: (day, n) => `${day}, ${n} jeda`,

  yourWorkday: 'Hari kerja Anda',
  settingsIntroWeb: 'Uji coba peramban. Biarkan tab ini terlihat agar pengingat di halaman muncul.',
  settingsIntro:
    'Pengingat lokal yang tenang. Tanpa akses kalender. Izin notifikasi hanya diminta saat Anda menyimpan dengan pengingat aktif.',
  remindersOn: 'Pengingat aktif',
  off: 'Nonaktif',
  workDays: 'Hari kerja',
  from: (time) => `Dari ${time}`,
  until: (time) => `Sampai ${time}`,
  later: 'Lebih lambat',
  earlier: 'Lebih awal',
  startLater: 'Mulai satu jam lebih lambat',
  startEarlier: 'Mulai satu jam lebih awal',
  endLater: 'Selesai satu jam lebih lambat',
  endEarlier: 'Selesai satu jam lebih awal',
  remindEvery: 'Ingatkan setiap · menit',
  lunchMuted: 'Makan siang senyap · 12–13',
  muteLunch: 'Senyapkan makan siang · 12–13',
  scheduleNote:
    'Pengingat pertama muncul satu interval setelah mulai bekerja. Jam selesai tetap senyap. Buka aplikasi tiap minggu dan setelah bepergian untuk memperbarui hingga 48 pengingat mendatang.',
  comingUp: 'Akan datang',
  noUpcoming: 'Pilih hari dan perpanjang rentang jam kerja.',
  tapsOn: 'Ketukan aktif',
  tapsOff: 'Ketukan nonaktif',
  tapsOnSpoken: 'Ketukan getar lembut antar gerakan aktif',
  tapsOffSpoken: 'Ketukan getar lembut antar gerakan nonaktif',
  saveSchedule: 'Simpan jadwal',
  updatingReminders: 'Memperbarui pengingat…',
  onThisDevice: 'Di perangkat ini',
  storedNote:
    'Hanya pengaturan Anda dan 500 waktu penyelesaian terakhir yang disimpan di perangkat ini. Tanpa akun.',
  statsNote:
    ' Statistik penggunaan anonim (pembukaan aplikasi, lama sesi, jumlah pemakaian fitur) dikirim ke server kami sendiri dan aktif sampai Anda mematikannya di bawah.',
  privacyPolicy: 'Kebijakan privasi',
  privacyPolicySpoken: 'Membuka kebijakan privasi DeskBreak di peramban Anda',
  couldNotOpenPrivacy: 'Kebijakan privasi tidak dapat dibuka.',
  shareHistory: 'Bagikan riwayat',
  shareHistorySpoken: 'Membagikan waktu penyelesaian sebagai teks CSV',
  couldNotShare: 'Riwayat tidak dapat dibagikan.',
  clearHistory: 'Hapus riwayat',
  clearTitle: 'Hapus riwayat jeda?',
  clearMessage: (n) =>
    `Tindakan ini menghapus ${n} waktu jeda tersimpan dari perangkat ini. Pengaturan tetap ada.`,
  clearConfirm: 'Hapus',
  undoClear: 'Urungkan hapus',
  undoClearSpoken: 'Mengembalikan riwayat jeda yang baru saja Anda hapus',
  historyCleared: 'Riwayat dihapus.',

  channelName: 'Jeda meja yang tenang',
  notificationTitle: 'Sejenak jauh dari layar',
  notificationBody: 'Siap untuk jeda sambil duduk? Buka DeskBreak saat Anda sempat.',
};

export default s;
