/** Asks once, after the first saved discard, with one line of reason. */
import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useTrack } from '@foundry/telemetry';
import { noteAnswer, nudgeAnswered, requestPermission } from '../services/nudger.ts';
import { commit, current } from '../state/store.ts';

export const questionPending = (): boolean =>
  current().ledger.discards.length > 0 && !nudgeAnswered();

export function useNudgeQuestion(): void {
  const track = useTrack();
  useFocusEffect(
    useCallback(() => {
      if (!questionPending()) return;
      const answer = async (yes: boolean): Promise<void> => {
        noteAnswer();
        const granted = yes && (await requestPermission().catch(() => false));
        commit((l) => ({ ...l, settings: { ...l.settings, reminders: granted } }));
        track('nudge_answered', { result: granted ? 'granted' : 'declined' });
      };
      Alert.alert(
        'Kitchen notes?',
        'A short note when your own log shows something worth a look.',
        [
          { text: 'Not now', style: 'cancel', onPress: () => void answer(false) },
          { text: 'Allow notes', onPress: () => void answer(true) },
        ],
      );
    }, [track]),
  );
}
