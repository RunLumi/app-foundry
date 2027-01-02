import type { IconName } from '../../../../packages/icons/src/registry.ts';

export const REASONS = ['overmade', 'spoiled', 'trim', 'expired', 'dropped', 'plate'] as const;
export type Reason = (typeof REASONS)[number];

export const isReason = (value: unknown): value is Reason =>
  (REASONS as readonly unknown[]).includes(value);

/** A reason is never told by colour alone: each has a symbol and a word. */
export const REASON_INFO: Readonly<Record<Reason, Readonly<{ label: string; icon: IconName }>>> = {
  overmade: { label: 'Overmade', icon: 'empty' },
  spoiled: { label: 'Spoiled', icon: 'drop' },
  trim: { label: 'Trim', icon: 'scissors' },
  expired: { label: 'Expired', icon: 'soon' },
  dropped: { label: 'Dropped', icon: 'keepLow' },
  plate: { label: 'Plate', icon: 'feed' },
};
