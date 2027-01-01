import { Alert } from 'react-native';
import type { Farm } from './domain/types.ts';
import { refreshNudge } from './services/nudges.ts';
import { getSnapshot, setFarm } from './store.ts';
import { notSaved } from './ui/notSaved.ts';
import { t } from './i18n/index.ts';

/** Applies one change to what is saved now. A refused change is explained and nothing moves. */
export function act(change: (farm: Farm) => Farm): boolean {
  if (getSnapshot().blocked) {
    Alert.alert(t.notSavedTitle, t.blockedBody);
    return false;
  }
  let next: Farm;
  try {
    next = change(getSnapshot().farm);
  } catch (e) {
    Alert.alert(t.notSavedTitle, e instanceof RangeError ? e.message : t.tryAgain);
    return false;
  }
  if (!setFarm(next)) {
    notSaved();
    return false;
  }
  refreshNudge();
  return true;
}
