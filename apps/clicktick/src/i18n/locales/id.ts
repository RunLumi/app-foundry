import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Kuningan', signal: 'Merah', teal: 'Hijau toska', cobalt: 'Biru', moss: 'Hijau', plum: 'Ungu plum' },

  countersTitle: 'Penghitung',
  addCounter: 'Tambah penghitung',
  defaultName: 'Penghitung',
  emptyTitle: 'Hitung apa saja',
  emptyHint: 'Orang di pintu, putaran, repetisi, baris rajutan. Sekali ketuk per hitungan.',
  openSettings: 'Pengaturan',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} dari ${goal}`),
  openHint: 'Membuka penghitung.',
  goalShort: (goal) => `Target ${goal}`,

  back: 'Kembali',
  plateHint: (step) => `Ketuk di mana saja untuk menambah ${step}. Geser ke atas atau bawah untuk mengubah hitungan.`,
  minus: (step) => `Kurangi ${step}`,
  undo: 'Urungkan ketukan terakhir',
  edit: 'Edit penghitung',
  history: 'Riwayat',
  reset: 'Reset',
  resetHint: 'Tahan untuk reset',
  savedToHistory: 'Disimpan ke riwayat',
  undoReset: 'Urungkan',
  goalReached: 'Target tercapai',
  pace: (perMinute) => `${perMinute} per menit`,
  lastMinute: (n) => `${n} dalam semenit terakhir`,
  sinceLast: (clock) => `Ketukan terakhir ${clock} lalu`,
  sessionTime: (clock) => `Sesi ${clock}`,
  notStarted: 'Ketuk untuk mulai menghitung',
  atLimit: 'Ini hitungan tertinggi.',

  editTitle: 'Edit penghitung',
  name: 'Nama',
  step: 'Langkah',
  stepSpoken: (n) => `Langkah ${n}`,
  goal: 'Target',
  noGoal: 'Tanpa target',
  goalValue: (n) => `Target ${n}`,
  lessGoal: 'Turunkan target',
  moreGoal: 'Naikkan target',
  colorLabel: 'Warna',
  save: 'Simpan',
  cancel: 'Batal',
  deleteCounter: 'Hapus',
  deleteTitle: (name) => `Hapus ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Hitungannya, ${count}, akan hilang permanen.`
      : `Hitungannya, ${count}, dan ${sessions} sesi tersimpan akan hilang permanen.`,

  historyEmptyTitle: 'Belum ada sesi',
  historyEmptyHint: 'Reset penghitung untuk menyimpan sesinya di sini.',
  sessionRow: (when, count, duration) => `${when} · ${count} dalam ${duration}`,
  shareCsv: 'Bagikan CSV',
  runningNow: 'Sedang menghitung',

  settingsTitle: 'Pengaturan',
  counting: 'Penghitungan',
  tapClick: 'Getar ketukan',
  tapClickHint: 'Getaran ringan di setiap hitungan.',
  keepAwake: 'Layar tetap menyala',
  keepAwakeHint: 'Selama penghitung terbuka.',
  data: 'Data Anda',
  exportAll: 'Ekspor semua',
  exportHint: 'Semua sesi dalam file CSV untuk spreadsheet.',
  about: 'Tentang',
  privacy: 'Privasi',
  support: 'Dukungan',
  terms: 'Ketentuan Penggunaan',
  footer: 'Tanpa iklan, tanpa akun. Bisa offline.',
  unreadable: 'Data tersimpan tidak bisa dibaca. Data itu disisihkan dan tidak ada yang ditimpa.',
  shareFailed: 'File tidak bisa dibagikan.',

  csv: {
    counter: 'Penghitung', started: 'Mulai', ended: 'Selesai', count: 'Hitungan', taps: 'Ketukan', perMinute: 'Per menit',
    status: 'Status', running: 'berjalan', filed: 'tersimpan',
  },
};

export default s;
