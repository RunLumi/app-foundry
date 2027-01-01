/**
 * Slate and bone: a limestone ground, a dark slate tray (the same in both themes, like a real dice tray), bone dice
 * with slate numerals, one terracotta accent for Roll. Every text pair is at least 4.5:1 (tests/palette.test.mjs).
 */
export interface Ink {
  ground: string; card: string; cardPressed: string; ink: string; muted: string; rule: string;
  accent: string; onAccent: string; warn: string; ok: string;
  /** The tray well and what sits in it. */
  tray: string; trayRule: string; onTray: string; onTrayMuted: string;
  bone: string; boneInk: string; crit: string; fumble: string;
}

const trayParts = {
  tray: '#232A2F', trayRule: '#3A434A', onTray: '#F4EEDF', onTrayMuted: '#AEB6BC',
  bone: '#F4EEDF', boneInk: '#1E2226', crit: '#E8B949', fumble: '#F2957A',
};

export const light: Ink = {
  ground: '#ECE8E1', card: '#FAF8F4', cardPressed: '#E0DAD0', ink: '#1E2226', muted: '#555B60', rule: '#D4CEC4',
  accent: '#A63D26', onAccent: '#FFFFFF', warn: '#8A3A00', ok: '#1E6B3A', ...trayParts,
};

export const dark: Ink = {
  ground: '#101315', card: '#1A1F23', cardPressed: '#262C31', ink: '#ECE8E1', muted: '#A7AEB3', rule: '#2D3439',
  accent: '#E58468', onAccent: '#101315', warn: '#FFB27A', ok: '#7FD49B', ...trayParts, tray: '#0A0D0F', trayRule: '#262D33',
};
