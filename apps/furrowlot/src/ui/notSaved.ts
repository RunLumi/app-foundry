import { Alert } from 'react-native';
import { t } from '../i18n/index.ts';

/** The device refused the write, so nothing changed on screen or in the log. */
export const notSaved = (): void => Alert.alert(t.notSavedTitle, t.freeStorage);
