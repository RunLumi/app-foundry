import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'สีทองเหลือง', signal: 'สีแดง', teal: 'สีเขียวน้ำทะเล', cobalt: 'สีน้ำเงิน', moss: 'สีเขียว', plum: 'สีม่วงพลัม' },

  countersTitle: 'ตัวนับ',
  addCounter: 'เพิ่มตัวนับ',
  defaultName: 'ตัวนับ',
  emptyTitle: 'นับอะไรก็ได้',
  emptyHint: 'คนเข้าประตู รอบวิ่ง จำนวนครั้ง แถวถัก แตะครั้งเดียวต่อหนึ่งนับ',
  openSettings: 'การตั้งค่า',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} จาก ${goal}`),
  openHint: 'เปิดตัวนับ',
  goalShort: (goal) => `เป้าหมาย ${goal}`,

  back: 'กลับ',
  plateHint: (step) => `แตะตรงไหนก็ได้เพื่อเพิ่ม ${step} ปัดขึ้นหรือลงเพื่อเปลี่ยนจำนวน`,
  minus: (step) => `ลบออก ${step}`,
  undo: 'เลิกทำการแตะล่าสุด',
  edit: 'แก้ไขตัวนับ',
  history: 'ประวัติ',
  reset: 'รีเซ็ต',
  resetHint: 'กดค้างเพื่อรีเซ็ต',
  savedToHistory: 'บันทึกลงประวัติแล้ว',
  undoReset: 'เลิกทำ',
  goalReached: 'ถึงเป้าหมายแล้ว',
  pace: (perMinute) => `${perMinute} ต่อนาที`,
  lastMinute: (n) => `${n} ในนาทีที่ผ่านมา`,
  sinceLast: (clock) => `แตะล่าสุดเมื่อ ${clock} ที่แล้ว`,
  sessionTime: (clock) => `รอบนับ ${clock}`,
  notStarted: 'แตะเพื่อเริ่มนับ',
  atLimit: 'นี่คือจำนวนสูงสุดที่นับได้',

  editTitle: 'แก้ไขตัวนับ',
  name: 'ชื่อ',
  step: 'ขั้นการนับ',
  stepSpoken: (n) => `นับทีละ ${n}`,
  goal: 'เป้าหมาย',
  noGoal: 'ไม่มีเป้าหมาย',
  goalValue: (n) => `เป้าหมาย ${n}`,
  lessGoal: 'ลดเป้าหมาย',
  moreGoal: 'เพิ่มเป้าหมาย',
  colorLabel: 'สี',
  save: 'บันทึก',
  cancel: 'ยกเลิก',
  deleteCounter: 'ลบ',
  deleteTitle: (name) => `ลบ ${name} หรือไม่`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `จำนวนนับ ${count} จะถูกลบอย่างถาวร`
      : `จำนวนนับ ${count} และรอบนับที่บันทึกไว้ ${sessions} รอบจะถูกลบอย่างถาวร`,

  historyEmptyTitle: 'ยังไม่มีรอบนับ',
  historyEmptyHint: 'รีเซ็ตตัวนับเพื่อบันทึกรอบนับไว้ที่นี่',
  sessionRow: (when, count, duration) => `${when} · ${count} ใน ${duration}`,
  shareCsv: 'แชร์ CSV',
  runningNow: 'กำลังนับ',

  settingsTitle: 'การตั้งค่า',
  counting: 'การนับ',
  tapClick: 'สั่นเมื่อแตะ',
  tapClickHint: 'สั่นเบา ๆ ทุกครั้งที่นับ',
  keepAwake: 'เปิดหน้าจอค้างไว้',
  keepAwakeHint: 'ขณะเปิดตัวนับอยู่',
  data: 'ข้อมูลของคุณ',
  exportAll: 'ส่งออกทั้งหมด',
  exportHint: 'ทุกรอบนับเป็นไฟล์ CSV สำหรับสเปรดชีต',
  about: 'เกี่ยวกับ',
  privacy: 'ความเป็นส่วนตัว',
  support: 'ฝ่ายสนับสนุน',
  terms: 'ข้อกำหนดการใช้งาน',
  footer: 'ไม่มีโฆษณา ไม่ต้องมีบัญชี ใช้งานออฟไลน์ได้',
  unreadable: 'อ่านข้อมูลที่บันทึกไว้ไม่ได้ ระบบเก็บแยกไว้และไม่ได้เขียนทับ',
  shareFailed: 'แชร์ไฟล์ไม่ได้',

  csv: {
    counter: 'ตัวนับ', started: 'เริ่ม', ended: 'สิ้นสุด', count: 'จำนวน', taps: 'การแตะ', perMinute: 'ต่อนาที',
    status: 'สถานะ', running: 'กำลังนับ', filed: 'บันทึกแล้ว',
  },
};

export default s;
