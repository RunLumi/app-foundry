import { REASON_INFO, type Reason } from '../domain/reasons.ts';
import { Chip } from './Chip.tsx';
import { useColors } from './tokens.ts';

type Props = Readonly<{ reason: Reason; selected: boolean; onPress: (reason: Reason) => void }>;

export function ReasonChip({ reason, selected, onPress }: Props) {
  const colors = useColors();
  const { label, icon } = REASON_INFO[reason];
  return (
    <Chip
      label={label}
      icon={icon}
      iconColor={colors.reasons[reason]}
      selected={selected}
      onPress={() => onPress(reason)}
    />
  );
}
