import { Text, type TextProps } from 'react-native';
import { TYPE, useColors } from './tokens.ts';

type Props = TextProps &
  Readonly<{ as?: keyof typeof TYPE; tone?: 'ink' | 'soft' | 'accent'; right?: boolean }>;

/** Text in the app's scale and colours. It follows the system text size. */
export function Say({ as = 'body', tone = 'ink', right, style, ...rest }: Props) {
  const colors = useColors();
  return (
    <Text
      style={[TYPE[as], { color: colors[tone] }, right ? { textAlign: 'right' } : null, style]}
      {...rest}
    />
  );
}
