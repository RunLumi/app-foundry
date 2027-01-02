/**
 * Ledger paper and forest ink: a warm paper ground, deep green for principal and the one action, ochre for interest.
 * Interest is never told by colour alone: the bar has labels and the ochre part is hatched. Every text pair reaches
 * 4.5:1 (tests/palette.test.mjs).
 */
export interface Ink {
  ground: string; card: string; cardPressed: string; ink: string; muted: string; rule: string;
  accent: string; onAccent: string; warn: string; ok: string;
  /** The payment panel at the top (the "rail"): the same deep green in both themes. */
  rail: string; onRail: string; onRailMuted: string;
  /** Bar segments. */
  principal: string; interest: string; interestText: string;
}

const railParts = { rail: '#173F34', onRail: '#F5EFE2', onRailMuted: '#B9CCC3' };

export const light: Ink = {
  ground: '#F3EFE6', card: '#FFFDF8', cardPressed: '#E9E3D6', ink: '#1C2321', muted: '#535D58', rule: '#DDD6C8',
  accent: '#1F5C4A', onAccent: '#FFFFFF', warn: '#8A3A00', ok: '#1E6B3A',
  ...railParts, principal: '#F5EFE2', interest: '#D99A32', interestText: '#7A4E0E',
};

export const dark: Ink = {
  ground: '#0F1412', card: '#18201D', cardPressed: '#232D29', ink: '#EEE9DF', muted: '#A6B0AA', rule: '#2A3430',
  accent: '#7FC8A9', onAccent: '#0F1412', warn: '#FFB27A', ok: '#7FD49B',
  ...railParts, rail: '#123229', principal: '#F5EFE2', interest: '#D99A32', interestText: '#E6B565',
};
