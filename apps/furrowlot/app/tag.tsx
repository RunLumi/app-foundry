import { View, useWindowDimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tagFontSize } from '../src/domain/tagSize.ts';
import { MainAction } from '../src/ui/kit.tsx';
import { CORNER, sides, usePaint } from '../src/ui/theme.ts';
import { Stamp, Text } from '../src/ui/type.tsx';
import { t } from '../src/i18n/index.ts';

/** The lot code as it is written on a crate, large enough to read across a table. */
export default function TagScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    code = '',
    crop = '',
    net = '',
  } = useLocalSearchParams<{
    code?: string;
    crop?: string;
    net?: string;
  }>();
  const size = tagFontSize(width, code.length);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: p.paper,
        justifyContent: 'center',
        ...sides(inset),
      }}
    >
      {code ? (
        <View
          style={{
            borderWidth: 2,
            borderColor: p.ink,
            borderRadius: CORNER,
            backgroundColor: p.sheet,
            paddingTop: 44,
            paddingBottom: 24,
            paddingHorizontal: 16,
            gap: 12,
            alignItems: 'center',
          }}
        >
          <View
            accessible={false}
            style={{
              position: 'absolute',
              top: 14,
              start: 14,
              width: 18,
              height: 18,
              borderRadius: 9,
              borderWidth: 2,
              borderColor: p.ink,
              backgroundColor: p.paper,
            }}
          />
          <Stamp
            size={size}
            color={p.ink}
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{ writingDirection: 'ltr' }}
            accessibilityLabel={t.lotSpoken(code.split('').join(' '))}
          >
            {code}
          </Stamp>
          {crop ? (
            <Text style={{ color: p.ink, fontSize: 20, fontWeight: '600' }}>{crop}</Text>
          ) : null}
          {net ? <Text style={{ color: p.faded, fontSize: 20 }}>{net}</Text> : null}
        </View>
      ) : null}
      <View style={{ paddingTop: 32, paddingBottom: inset.bottom + 10 }}>
        <MainAction label={t.done} icon="done" onPress={() => router.back()} />
      </View>
    </View>
  );
}
