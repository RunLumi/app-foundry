/** What the weight keypad holds after one key. Pure. */
export function pressKey(typed: string, key: string): string {
  if (key === 'erase') return typed.slice(0, -1);
  if (key === '.') return typed.includes('.') ? typed : `${typed || '0'}.`;
  const next = typed === '0' ? key : `${typed}${key}`;
  return /^\d{0,6}(\.\d{0,2})?$/.test(next) ? next : typed;
}
