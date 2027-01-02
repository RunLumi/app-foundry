import { Text, View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { numberText, type Ink } from '../theme';
import { IconButton } from './IconButton';

interface Props {
  ink: Ink;
  icon: IconName;
  label: string;
  value: string;
  onLess: () => void;
  onMore: () => void;
  lessLabel: string;
  moreLabel: string;
  lessDisabled?: boolean;
  moreDisabled?: boolean;
}

/** A labelled value with 48 pt earlier/later buttons; adjustable for VoiceOver and TalkBack. */
export function Stepper({ ink, icon, label, value, onLess, onMore, lessLabel, moreLabel, lessDisabled, moreDisabled }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Icon name={icon} size={18} color={ink.muted} />
      <View accessible accessibilityRole="adjustable" accessibilityLabel={label} accessibilityValue={{ text: value }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => (e.nativeEvent.actionName === 'increment' ? (moreDisabled ? undefined : onMore()) : (lessDisabled ? undefined : onLess()))}
        style={{ flex: 1 }}>
        <Text style={{ color: ink.ink, fontSize: 15, fontWeight: '600' }}>{label}</Text>
        <Text style={[numberText, { color: ink.ink, fontSize: 17 }]}>{value}</Text>
      </View>
      <IconButton icon="chevronLeft" label={lessLabel} color={ink.ink} pressed={ink.cardPressed} onPress={onLess} disabled={lessDisabled}
        style={{ borderWidth: 1, borderColor: ink.rule }} />
      <IconButton icon="chevronRight" label={moreLabel} color={ink.ink} pressed={ink.cardPressed} onPress={onMore} disabled={moreDisabled}
        style={{ borderWidth: 1, borderColor: ink.rule }} />
    </View>
  );
}
