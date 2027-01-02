import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { Say } from './Say.tsx';
import { ROW, SPACE, useColors } from './tokens.ts';

type Props = Readonly<{
  icon: IconName;
  iconColor?: string;
  title: string;
  detail: string;
  value?: string;
  subvalue?: string;
  children?: ReactNode;
}>;

/** One ruled line: symbol, name and detail on the left, figures right-aligned. */
export function LedgerRow({ icon, iconColor, title, detail, value, subvalue, children }: Props) {
  const colors = useColors();
  return (
    <View
      style={{
        minHeight: ROW,
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACE * 1.5,
        borderBottomWidth: 1,
        borderColor: colors.rule,
        paddingVertical: SPACE / 2,
      }}
    >
      <Icon name={icon} size={22} color={iconColor ?? colors.soft} />
      <View accessible style={{ flex: 1 }}>
        <Say>{title}</Say>
        <Say as="caption" tone="soft">
          {detail}
        </Say>
      </View>
      {value === undefined ? null : (
        <View accessible>
          <Say right>{value}</Say>
          {subvalue ? (
            <Say as="caption" tone="accent" right>
              {subvalue}
            </Say>
          ) : null}
        </View>
      )}
      {children}
    </View>
  );
}
