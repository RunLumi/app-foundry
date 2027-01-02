import { View } from 'react-native';
import { Icon } from '@foundry/icons';
import { PrimaryButton } from './PrimaryButton.tsx';
import { Say } from './Say.tsx';
import { SPACE, useColors } from './tokens.ts';

/** The bin symbol, one line and the action. */
export function Empty({ line, onLog }: Readonly<{ line: string; onLog?: () => void }>) {
  const colors = useColors();
  return (
    <View style={{ alignItems: 'center', gap: SPACE * 2, paddingVertical: SPACE * 5 }}>
      <Icon name="delete" size={56} color={colors.soft} />
      <Say>{line}</Say>
      {onLog ? <PrimaryButton label="Log discard" icon="add" onPress={onLog} /> : null}
    </View>
  );
}
