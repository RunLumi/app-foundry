import type { Strings } from '../types.ts';

const s: Strings = {
  areas: ['Leher', 'Bahu', 'Tangan', 'Mata', 'Belakang', 'Pergelangan kaki'],
  moves: [
    {
      title: 'Pusingan lembut',
      detail:
        'Rendahkan bahu. Pusingkan kepala sedikit ke kiri, kembali ke tengah, kemudian cuba ke kanan.',
    },
    {
      title: 'Telinga ke arah bahu',
      detail:
        'Duduk tegak. Condongkan sebelah telinga ke arah bahu, kembali ke tengah, kemudian tukar sisi. Rendahkan kedua-dua bahu.',
    },
    {
      title: 'Buka dada',
      detail:
        'Duduk tegak dengan lengan santai. Tarik bahu perlahan ke belakang dan ke bawah, kemudian lepaskan.',
    },
    {
      title: 'Putaran bahu perlahan',
      detail:
        'Angkat bahu ke arah telinga, putar ke belakang, kemudian jatuhkan. Buat bulatan kecil dan lancar.',
    },
    {
      title: 'Renggangkan tangan',
      detail:
        'Santaikan pergelangan tangan. Buka jari perlahan-lahan, kemudian biarkan ia menggenggam longgar.',
    },
    {
      title: 'Balik tapak tangan',
      detail:
        'Letakkan lengan bawah di atas paha. Perlahan-lahan halakan tapak tangan ke atas, kemudian ke bawah. Lembutkan pergelangan.',
    },
    {
      title: 'Pandang jauh',
      detail:
        'Pandang ke arah sesuatu yang jauh di sebalik skrin. Kelip mata seperti biasa. Terus pandang hingga arahan seterusnya.',
    },
    {
      title: 'Lukis bulatan perlahan',
      detail:
        'Jangan gerakkan kepala. Lukis bulatan besar perlahan-lahan dengan mata, kelip, kemudian pusing arah bertentangan.',
    },
    {
      title: 'Pusing di kerusi',
      detail:
        'Silangkan lengan dengan santai. Kekalkan pinggul dan pusingkan badan atas sedikit ke setiap arah, lalu kembali ke tengah.',
    },
    {
      title: 'Jangkau ke sisi',
      detail:
        'Angkat sebelah lengan dan jangkau perlahan ke atas dan ke sisi. Kekalkan punggung di tempat duduk. Turunkan, kemudian tukar sisi.',
    },
    {
      title: 'Lurus dan lentur kaki',
      detail:
        'Pegang tempat duduk. Luruskan sebelah kaki sedikit, halakan jari kaki ke depan, kemudian tarik semula. Tukar kaki.',
    },
    {
      title: 'Angkat tumit dan jari',
      detail:
        'Tapak kaki rata di bawah lutut. Angkat kedua-dua tumit, turunkan, kemudian angkat jari kaki. Buat perlahan.',
    },
  ],
  cues: {
    'Turn left': 'Pusing ke kiri',
    'Turn right': 'Pusing ke kanan',
    'Tilt left': 'Condong ke kiri',
    'Tilt right': 'Condong ke kanan',
    'Reach left': 'Jangkau ke kiri',
    'Reach right': 'Jangkau ke kanan',
    Hold: 'Tahan',
    'Back to center': 'Kembali ke tengah',
    'Back and down': 'Ke belakang dan bawah',
    Release: 'Lepaskan',
    Rest: 'Rehat',
    Lift: 'Angkat',
    'Roll back': 'Putar ke belakang',
    'Let them drop': 'Jatuhkan',
    Settle: 'Bertenang',
    'Open wide': 'Buka luas',
    'Curl loosely': 'Genggam longgar',
    'Palms up': 'Tapak ke atas',
    'Palms down': 'Tapak ke bawah',
    'Look far away': 'Pandang jauh',
    Blink: 'Kelip mata',
    'Circle slowly': 'Bulatan perlahan',
    'Circle back': 'Arah bertentangan',
    'Lower the arm': 'Turunkan lengan',
    'Point your toes': 'Halakan jari kaki',
    'Draw them back': 'Tarik semula',
    'Switch feet': 'Tukar kaki',
    'Heels up': 'Tumit ke atas',
    Lower: 'Turunkan',
    'Toes up': 'Jari ke atas',
  },

  reminders: 'Peringatan',
  cancel: 'Batal',
  home: 'Utama',

  temporaryMode: 'Mod sementara. Simpanan dan peringatan tidak tersedia.',
  storageUnavailable: 'Perubahan hanya sementara. Storan peranti tidak tersedia.',
  checkNotifications: 'Semak tetapan pemberitahuan.',
  remindersBlocked:
    'Peringatan disekat. Benarkan pemberitahuan dalam tetapan sistem atau simpan dengan peringatan dimatikan.',
  checkSystemNotifications: 'Semak tetapan pemberitahuan sistem dan cuba lagi.',
  allowOrTurnOff: 'Benarkan pemberitahuan dalam tetapan sistem, atau matikan peringatan.',
  couldNotSchedule: 'Peringatan tidak dapat dijadualkan. Cuba lagi.',
  systemSettings: 'Tetapan sistem',

  updatingSchedule: 'Mengemas kini jadual…',
  scheduleUnconfirmed: 'Jadual belum disahkan',
  remindersOff: 'Peringatan dimatikan',
  nextBreak: (when) => `Rehat seterusnya · ${when}`,
  noBreaksInWindow: 'Tiada rehat dalam tempoh ini',

  breakReady: 'Rehat seterusnya sudah tiba.',
  breaksTodayMicro: (n) => `${n} rehat hari ini`,
  takeABreather: 'Tarik nafas seketika.',
  movesCount: (n) => `${n} × 30 saat`,
  sec30: '30 saat',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Mula rehat',
  startBreakSpoken: 'Memulakan rehat duduk berpandu',
  safetyHome:
    'Gunakan kerusi yang stabil dan tidak beroda. Bergerak dengan lembut dan berhenti jika anda rasa sakit atau pening.',
  startWith: 'Mula dengan',
  rotate: 'Bergilir',
  quietUntil: (when) => `Senyap hingga ${when}`,
  meetingComingUp: 'Ada mesyuarat nanti?',
  resumeSchedule: 'Sambung jadual',
  pauseMinutes: (m) => `Jeda ${m}m`,
  pauseMinutesSpoken: (m) => `Jedakan peringatan selama ${m} minit`,
  doneForToday: 'Cukup hari ini',
  setWorkHours: 'Tetapkan waktu kerja',
  browseGuides: 'Lihat panduan',
  browseGuidesSpoken: 'Memaparkan kesemua dua belas gerakan duduk',
  browserTrial:
    'Percubaan pelayar · Peringatan hanya muncul semasa halaman ini terbuka dan kelihatan.',

  seatedGuides: 'Panduan duduk',
  guidesIntro:
    'Kaki disokong. Bernafas seperti biasa dan kekal dalam julat yang selesa. Lakukan hanya pergerakan yang terasa selesa. Dapatkan nasihat doktor jika anda mempunyai sekatan.',
  chooseArea: (area) => `Pilih ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Mulakan rehat dengan ${area.toLowerCase()}`,

  secondsLeft: (n) => `${n} saat lagi untuk gerakan ini`,
  sec: 'saat',
  paused: 'Dijeda',
  now: 'Sekarang',
  restWhenYouLike: 'Berehat bila-bila anda mahu',
  nextMove: (title) => `Seterusnya · ${title}`,
  lastMovement: 'Gerakan terakhir',
  resume: 'Sambung',
  pause: 'Jeda',
  swapMove: 'Tukar gerakan',
  endEarly: 'Tamat awal',
  stopIfUncomfortable: 'Berhenti jika tidak selesa. Berehatlah bila-bila anda mahu.',
  moveOf: (n, count) => `Gerakan ${n} daripada ${count}`,
  moveAnnouncement: (n, count, title) => `Gerakan ${n} daripada ${count}: ${title}`,

  breakComplete: 'Rehat selesai.',
  breaksTodayCount: () => 'rehat hari ini',
  done: 'Selesai',
  doneSpoken: 'Kembali ke skrin utama',

  lastSevenDays: 'Tujuh hari lepas',
  daysWithABreak: (n) => `${n} hari dengan rehat`,
  dayBreaks: (day, n) => `${day}, ${n} rehat`,

  yourWorkday: 'Hari kerja anda',
  settingsIntroWeb: 'Percubaan pelayar. Pastikan tab ini kelihatan untuk peringatan dalam halaman.',
  settingsIntro:
    'Peringatan setempat yang senyap. Tiada akses kalendar. Kami hanya meminta kebenaran pemberitahuan apabila anda menyimpan dengan peringatan dihidupkan.',
  remindersOn: 'Peringatan hidup',
  off: 'Mati',
  workDays: 'Hari bekerja',
  from: (time) => `Dari ${time}`,
  until: (time) => `Hingga ${time}`,
  later: 'Lewatkan',
  earlier: 'Awalkan',
  startLater: 'Mula sejam lebih lewat',
  startEarlier: 'Mula sejam lebih awal',
  endLater: 'Tamat sejam lebih lewat',
  endEarlier: 'Tamat sejam lebih awal',
  remindEvery: 'Ingatkan setiap · minit',
  lunchMuted: 'Rehat tengah hari senyap · 12–13',
  muteLunch: 'Senyapkan tengah hari · 12–13',
  scheduleNote:
    'Peringatan pertama muncul selepas satu selang dari mula bekerja. Jam tamat adalah senyap. Buka setiap minggu dan selepas perjalanan untuk menyegarkan sehingga 48 makluman akan datang.',
  comingUp: 'Akan datang',
  noUpcoming: 'Pilih satu hari dan benarkan tempoh kerja yang lebih panjang.',
  tapsOn: 'Ketikan hidup',
  tapsOff: 'Ketikan mati',
  tapsOnSpoken: 'Ketikan haptik lembut antara gerakan dihidupkan',
  tapsOffSpoken: 'Ketikan haptik lembut antara gerakan dimatikan',
  saveSchedule: 'Simpan jadual',
  updatingReminders: 'Mengemas kini peringatan…',
  onThisDevice: 'Pada peranti ini',
  storedNote:
    'Hanya tetapan anda dan 500 masa selesai terakhir disimpan pada peranti ini. Tiada akaun.',
  statsNote:
    ' Statistik penggunaan tanpa nama (bukaan aplikasi, tempoh sesi, kiraan ciri) dihantar ke pelayan kami sendiri dan dihidupkan sehingga anda mematikannya di bawah.',
  privacyPolicy: 'Dasar privasi',
  privacyPolicySpoken: 'Membuka dasar privasi DeskBreak dalam pelayar anda',
  couldNotOpenPrivacy: 'Dasar privasi tidak dapat dibuka.',
  shareHistory: 'Kongsi sejarah',
  shareHistorySpoken: 'Berkongsi masa selesai sebagai teks CSV',
  couldNotShare: 'Sejarah tidak dapat dikongsi.',
  clearHistory: 'Padam sejarah',
  clearTitle: 'Padam sejarah rehat?',
  clearMessage: (n) =>
    `Ini akan membuang ${n} masa rehat yang disimpan daripada peranti ini. Tetapan kekal.`,
  clearConfirm: 'Padam',
  undoClear: 'Buat asal',
  undoClearSpoken: 'Memulihkan sejarah rehat yang baru anda padam',
  historyCleared: 'Sejarah dipadam.',

  channelName: 'Rehat meja yang senyap',
  notificationTitle: 'Seketika jauh daripada skrin',
  notificationBody: 'Sedia untuk rehat sambil duduk? Buka DeskBreak apabila sesuai.',
};

export default s;
