import * as Haptics from 'expo-haptics';

/** Haptics are an enhancement only: a failed call is ignored and never blocks a roll. */
const ignore = (): void => undefined;

/** The dice land (only while "Roll click" is on). See DESIGN.md "Motion and haptics". */
export function hapticRoll(): void {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(ignore);
}

/** A natural 20, or a saved roll was stored. */
export function hapticSuccess(): void {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
}

/** A die went into or out of the tray, or a setting changed. */
export function hapticSelection(): void {
  Haptics.selectionAsync().catch(ignore);
}
