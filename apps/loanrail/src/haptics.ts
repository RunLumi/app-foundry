import * as Haptics from 'expo-haptics';

/** Haptics are an enhancement only: a failed call is ignored. */
const ignore = (): void => undefined;

/** A loan was saved. */
export function hapticSuccess(): void {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
}

/** A stepper, toggle or pick changed. */
export function hapticSelection(): void {
  Haptics.selectionAsync().catch(ignore);
}
