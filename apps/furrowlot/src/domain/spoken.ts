/**
 * The sentence a screen reader speaks once a crate is saved: its net weight and the
 * lot code to write on the crate. Pure so the wording is testable without a device.
 */
export function savedSentence(code: string, net: string): string {
  return `Saved ${net}. Write ${code} on the crate.`;
}
