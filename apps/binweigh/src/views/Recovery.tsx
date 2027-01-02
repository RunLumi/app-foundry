/** Shown when the log on the device cannot be opened. The file is left as it is. */
import { View } from 'react-native';
import { reload } from '../state/store.ts';
import { PrimaryButton } from '../ui/PrimaryButton.tsx';
import { Say } from '../ui/Say.tsx';
import { SPACE } from '../ui/tokens.ts';
import { useRestore } from './useRestore.ts';

export function Recovery() {
  const restore = useRestore();
  return (
    <View style={{ gap: SPACE * 2 }}>
      <Say as="title" accessibilityRole="header">
        Your log could not be opened
      </Say>
      <Say>The file on this device has not been changed.</Say>
      <PrimaryButton label="Try again" icon="again" onPress={reload} />
      <PrimaryButton
        plain
        label="Restore backup"
        icon="restore"
        onPress={restore.start}
        disabled={restore.busy}
      />
    </View>
  );
}
