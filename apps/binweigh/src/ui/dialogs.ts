import { Alert } from 'react-native';

export function confirmDestructive(
  title: string,
  body: string,
  action: string,
  run: () => void,
): void {
  Alert.alert(title, body, [
    { text: 'Cancel', style: 'cancel' },
    { text: action, style: 'destructive', onPress: run },
  ]);
}

export function failed(title: string, body: string, retry?: () => void): void {
  Alert.alert(
    title,
    body,
    retry
      ? [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Retry', onPress: retry },
        ]
      : [{ text: 'OK' }],
  );
}
