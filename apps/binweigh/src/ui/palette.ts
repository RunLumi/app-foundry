/** The colours of DESIGN.md. No React Native import, so a unit test can check their contrast. */
import type { Reason } from '../domain/reasons.ts';

export type Palette = Readonly<{
  paper: string;
  raised: string;
  ink: string;
  soft: string;
  rule: string;
  accent: string;
  onAccent: string;
  reasons: Readonly<Record<Reason, string>>;
}>;

export const PALETTES: Readonly<Record<'light' | 'dark', Palette>> = {
  light: {
    paper: '#F6F4EF',
    raised: '#FFFFFF',
    ink: '#1B1D1F',
    soft: '#5B6168',
    rule: '#D9D4C7',
    accent: '#B4460F',
    onAccent: '#FFFFFF',
    reasons: {
      overmade: '#5E6B7A',
      spoiled: '#7A5C2E',
      trim: '#3F7A48',
      expired: '#8B3A62',
      dropped: '#2F6AA3',
      plate: '#8C6A12',
    },
  },
  dark: {
    paper: '#15171A',
    raised: '#1F2226',
    ink: '#F2EFE8',
    soft: '#A7ADB4',
    rule: '#30353B',
    accent: '#FF8A4C',
    onAccent: '#15171A',
    reasons: {
      overmade: '#9AA7B6',
      spoiled: '#D6A56B',
      trim: '#8FCB98',
      expired: '#D98BB3',
      dropped: '#8DBDE8',
      plate: '#E2BE5C',
    },
  },
};
