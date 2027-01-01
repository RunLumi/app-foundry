import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'สำรองข้อมูล',
  backupHint: 'ตัวนับและประวัติทั้งหมดในไฟล์เดียวที่คุณเก็บไว้เอง',
  restore: 'กู้คืน',
  restoreHint: 'แทนที่ข้อมูลในเครื่องด้วยไฟล์สำรอง',
  restoreTitle: (counters, sessions) =>
    `กู้คืนตัวนับ ${counters} รายการและรอบนับ ${sessions} รอบหรือไม่`,
  restoreMessage: 'ข้อมูลทั้งหมดในโทรศัพท์เครื่องนี้จะถูกแทนที่ โดยจะเก็บสำเนาข้อมูลเดิมไว้ในโทรศัพท์',
  restoreConfirm: 'แทนที่',
  restoreBad: 'ไฟล์นี้ไม่ใช่ข้อมูลสำรองของ Clicktick หรือไฟล์เสียหาย ไม่มีการเปลี่ยนแปลงใด ๆ',
  restoreDone: 'กู้คืนข้อมูลสำรองแล้ว',
};

export default d;
