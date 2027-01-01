import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Mahu diingatkan sekali-sekala?',
  offerBody: 'Hanya tentang kiraan anda sendiri, paling kerap beberapa hari sekali. Boleh ditutup dalam Tetapan.',
  offerYes: 'Ingatkan saya',
  offerNo: 'Bukan sekarang',
  section: 'Peringatan',
  turnOn: 'Hidupkan',
  kind: { open: 'Kiraan masih terbuka', close: 'Sasaran hampir dicapai', rhythm: 'Hari biasa' },
  kindHint: {
    open: 'Kiraan yang tidak disentuh beberapa hari.',
    close: 'Sasaran yang tinggal sedikit lagi.',
    rhythm: 'Hari yang anda biasa mengira.',
  },
  hour: 'Masa',
  hours: { 9: 'Pagi', 13: 'Tengah hari', 18: 'Petang' },
  lines: {
    open: [
      ['{name} berhenti di {count}', 'Ketikan terakhir hari {day}. Teruskan, atau set semula untuk menyimpannya.'],
      ['Masih di angka {count}', '{name} menunggu sejak hari {day}. Tahan Set semula sekali, ia masuk sejarah.'],
      ['{count} dan tidak berganjak', '{name}, tidak disentuh sejak hari {day}. Sudah siap? Simpan. Belum? Teruskan.'],
      ['Ada kiraan tertinggal', '{name}: {count}, sejak hari {day}. Roda angka tidak kisah. Sejarah anda mungkin kisah.'],
      ['{name} separuh jalan', 'Setakat ini {count}, ketikan terakhir hari {day}. Sambung dari situ.'],
      ['Ditinggalkan di {count}', 'Itu {name} pada hari {day}. Set semula menyimpannya berserta masa; tiada yang hilang.'],
    ],
    close: [
      ['{left} lagi', '{name} kini {count} daripada {goal}.'],
      ['{name}: {count} daripada {goal}', 'Yang terakhir, {left} lagi, paling pendek.'],
      ['Hampir {goal}', '{name} perlukan {left} lagi.'],
      ['Bar hampir penuh', '{name}, {count} daripada {goal}. Baki {left}.'],
      ['{left} ketikan lagi', '{name} berhenti di {count}. Sasarannya {goal}.'],
      ['Dalam jangkauan: {goal}', '{name} ada {count}. Bakinya {left}.'],
    ],
    rhythm: [
      ['Hari {day} lagi', 'Kiraan {name} pada hari {day} lepas: {last}.'],
      ['Hari ini {day}', '{name} biasanya dikira hari ini. Kali lepas: {last}.'],
      ['Tabiat hari {day}', '{name} mencapai {last} kali lepas. Mula bila sedia.'],
      ['{name}, ikut jadual', 'Anda paling kerap mengiranya pada hari {day}. Yang lepas tamat di {last}.'],
      ['Hari sama, kiraan baharu', 'Hari {day} lepas, {name} tamat di {last}.'],
      ['Kiraan hari {day}', '{name} mencapai {last} kali terakhir.'],
    ],
  },
};

export default n;
