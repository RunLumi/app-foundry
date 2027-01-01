import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Mau disenggol sesekali?',
  offerBody: 'Hanya soal hitungan Anda sendiri, paling sering beberapa hari sekali. Matikan di Pengaturan.',
  offerYes: 'Ingatkan saya',
  offerNo: 'Nanti saja',
  section: 'Pengingat',
  turnOn: 'Aktifkan',
  kind: { open: 'Hitungan terbuka', close: 'Target sudah dekat', rhythm: 'Hari biasa' },
  kindHint: {
    open: 'Hitungan yang beberapa hari tak disentuh.',
    close: 'Target yang hampir tercapai.',
    rhythm: 'Hari ketika Anda biasanya menghitung.',
  },
  hour: 'Waktu',
  hours: { 9: 'Pagi', 13: 'Siang', 18: 'Sore' },
  lines: {
    open: [
      ['{name} berhenti di {count}', 'Ketukan terakhir hari {day}. Lanjutkan, atau reset untuk mengarsipkan.'],
      ['Masih di angka {count}', '{name} menunggu sejak {day}. Tahan Reset, masuk ke riwayat.'],
      ['{count} dan bertahan', '{name}, tak disentuh sejak {day}. Selesai? Arsipkan. Belum? Teruskan.'],
      ['Ada angka tertinggal', '{name}: {count}, sejak {day}. Rodanya tidak keberatan. Riwayat Anda mungkin.'],
      ['{name} masih setengah jalan', '{count} sejauh ini, ketukan terakhir {day}. Lanjutkan dari situ.'],
      ['Ditinggal di {count}', 'Itu {name} pada hari {day}. Reset mengarsipkan beserta waktunya; tak ada yang hilang.'],
    ],
    close: [
      ['Kurang {left} lagi', '{name} ada di {count} dari {goal}.'],
      ['{name}: {count} dari {goal}', '{left} terakhir itu yang paling pendek.'],
      ['Dekat ke {goal}', '{name} butuh {left} lagi.'],
      ['Bilah hampir penuh', '{name}, {count} dari {goal}. Sisa {left}.'],
      ['{left} ketukan lagi selesai', '{name} berhenti di {count}. Targetnya {goal}.'],
      ['Terjangkau: {goal}', '{name} punya {count}. Sisanya {left}.'],
    ],
    rhythm: [
      ['{day} lagi', 'Hitungan {name} pada {day} lalu: {last}.'],
      ['Sekarang hari {day}', '{name} biasanya dihitung hari ini. Terakhir: {last}.'],
      ['Kebiasaan hari {day}', '{name} terakhir mencapai {last}. Siap kapan pun Anda mau.'],
      ['{name}, sesuai jadwal', 'Paling sering Anda hitung tiap {day}. Yang terakhir berakhir di {last}.'],
      ['Hari sama, hitungan baru', '{day} lalu, {name} berakhir di {last}.'],
      ['Hitungan {day} Anda', '{name} mencapai {last} terakhir kali.'],
    ],
  },
};

export default n;
