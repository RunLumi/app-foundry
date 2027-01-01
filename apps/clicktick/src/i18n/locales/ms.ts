import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Loyang', signal: 'Merah', teal: 'Hijau kebiruan', cobalt: 'Biru', moss: 'Hijau', plum: 'Ungu plum' },

  countersTitle: 'Pembilang',
  addCounter: 'Tambah pembilang',
  defaultName: 'Pembilang',
  emptyTitle: 'Kira apa sahaja',
  emptyHint: 'Orang di pintu, pusingan, ulangan, baris. Satu ketik setiap satu.',
  openSettings: 'Tetapan',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} daripada ${goal}`),
  openHint: 'Membuka pembilang.',
  goalShort: (goal) => `Sasaran ${goal}`,

  back: 'Kembali',
  plateHint: (step) => `Ketik di mana-mana untuk menambah ${step}. Leret ke atas atau bawah untuk mengubah kiraan.`,
  minus: (step) => `Tolak ${step}`,
  undo: 'Buat asal ketikan terakhir',
  edit: 'Edit pembilang',
  history: 'Sejarah',
  reset: 'Reset',
  resetHint: 'Tahan untuk reset',
  savedToHistory: 'Disimpan ke sejarah',
  undoReset: 'Buat asal',
  goalReached: 'Sasaran dicapai',
  pace: (perMinute) => `${perMinute} seminit`,
  lastMinute: (n) => `${n} dalam minit terakhir`,
  sinceLast: (clock) => `Ketikan terakhir ${clock} lalu`,
  sessionTime: (clock) => `Sesi ${clock}`,
  notStarted: 'Ketik untuk mula mengira',
  atLimit: 'Ini kiraan yang paling tinggi.',

  editTitle: 'Edit pembilang',
  name: 'Nama',
  step: 'Langkah',
  stepSpoken: (n) => `Langkah ${n}`,
  goal: 'Sasaran',
  noGoal: 'Tiada sasaran',
  goalValue: (n) => `Sasaran ${n}`,
  lessGoal: 'Kurangkan sasaran',
  moreGoal: 'Naikkan sasaran',
  colorLabel: 'Warna',
  save: 'Simpan',
  cancel: 'Batal',
  deleteCounter: 'Padam',
  deleteTitle: (name) => `Padam ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Kiraannya sebanyak ${count} akan hilang selama-lamanya.`
      : `Kiraannya sebanyak ${count} dan ${sessions} sesi yang disimpan akan hilang selama-lamanya.`,

  historyEmptyTitle: 'Belum ada sesi',
  historyEmptyHint: 'Reset pembilang untuk menyimpan sesinya di sini.',
  sessionRow: (when, count, duration) => `${when} · ${count} dalam ${duration}`,
  shareCsv: 'Kongsi CSV',
  runningNow: 'Sedang mengira',

  settingsTitle: 'Tetapan',
  counting: 'Pengiraan',
  tapClick: 'Klik ketikan',
  tapClickHint: 'Getaran ringan pada setiap kiraan.',
  keepAwake: 'Kekalkan skrin hidup',
  keepAwakeHint: 'Semasa pembilang dibuka.',
  data: 'Data anda',
  exportAll: 'Eksport semua',
  exportHint: 'Setiap sesi sebagai fail CSV untuk hamparan.',
  about: 'Perihal',
  privacy: 'Privasi',
  support: 'Sokongan',
  terms: 'Terma Penggunaan',
  footer: 'Tiada iklan, tiada akaun. Berfungsi di luar talian.',
  unreadable: 'Data yang disimpan tidak dapat dibaca. Ia diketepikan dan tiada apa-apa ditulis ganti padanya.',
  shareFailed: 'Fail tidak dapat dikongsi.',

  csv: {
    counter: 'Pembilang', started: 'Mula', ended: 'Tamat', count: 'Kiraan', taps: 'Ketikan', perMinute: 'Seminit',
    status: 'Status', running: 'berjalan', filed: 'disimpan',
  },
};

export default s;
