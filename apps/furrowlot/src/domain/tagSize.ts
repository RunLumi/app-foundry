/** Largest size a crate tag's lot code is set at, in points. */
const MAX_PT = 120;
/** Smallest size, still readable across a table. */
const MIN_PT = 40;
/** Room kept clear of the tag's edges, on both sides together. */
const MARGIN_PT = 96;
/** Average advance of one character of the fixed-width face, as a share of its size. */
const ADVANCE = 0.62;

/**
 * The font size at which a lot code of `length` characters fills the window `width`, kept between the smallest
 * and largest sizes. An empty code has no width to fill, so it takes the largest size.
 */
export function tagFontSize(width: number, length: number): number {
  if (length <= 0) return MAX_PT;
  const fit = (width - MARGIN_PT) / (length * ADVANCE);
  return Math.min(MAX_PT, Math.max(MIN_PT, Math.floor(fit)));
}
