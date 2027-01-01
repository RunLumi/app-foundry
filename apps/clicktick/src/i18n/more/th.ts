import type { MoreStrings } from '../moreTypes.ts';

const m: MoreStrings = {
  quickAdd: (step, name) => `เพิ่ม ${step} ให้ ${name}`,
  best: (count) => `สูงสุด ${count}`,
  average: (count) => `เฉลี่ย ${count}`,
  chartSpoken: (sessions, best, average) =>
    `${sessions} รอบนับล่าสุด สูงสุด ${best} เฉลี่ย ${average}`,
  backupNever: 'ยังไม่มีไฟล์สำรอง',
  backupAge: (days) =>
    days === 0 ? 'สร้างไฟล์สำรองวันนี้' : days === 1 ? 'สร้างไฟล์สำรองเมื่อวาน' : `สร้างไฟล์สำรองเมื่อ ${days} วันก่อน`,
};

export default m;
