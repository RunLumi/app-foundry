/** Today's local key, read again on focus and on return, so no screen shows yesterday as today. */
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { dayKeyAt } from '../domain/days.ts';

export function useToday(): string {
  const [today, setToday] = useState(() => dayKeyAt(Date.now()));
  const read = useCallback(() => setToday(dayKeyAt(Date.now())), []);
  useFocusEffect(read);
  useEffect(() => {
    const front = AppState.addEventListener('change', (state) => {
      if (state === 'active') read();
    });
    return () => front.remove();
  }, [read]);
  return today;
}
