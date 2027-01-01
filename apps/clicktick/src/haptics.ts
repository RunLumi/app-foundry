import * as Haptics from 'expo-haptics';

/** Haptics are an enhancement only: a failed call is ignored and never blocks counting. */
const ignore = (): void => undefined;

/** The click of one count (only when the user keeps "Tap click" on). See DESIGN.md "Motion and haptics". */
export function hapticCount(): void {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(ignore);
}

/** A goal was reached, or a reset was saved. */
export function hapticSuccess(): void {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
}

/** A setting or choice changed. */
export function hapticSelection(): void {
  Haptics.selectionAsync().catch(ignore);
}
