import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Say } from './Say.tsx';
import { SPACE, useColors } from './tokens.ts';

/** A ruled block of the log, with an optional small heading. No cards. */
export function Section({ title, children }: Readonly<{ title?: string; children: ReactNode }>) {
  const colors = useColors();
  return (
    <View style={{ borderTopWidth: 1, borderColor: colors.rule, paddingVertical: SPACE * 2 }}>
      {title ? (
        <Say as="caption" tone="soft" accessibilityRole="header" style={{ marginBottom: SPACE }}>
          {title}
        </Say>
      ) : null}
      {children}
    </View>
  );
}
