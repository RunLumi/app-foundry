import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import { numberText, type Ink } from '../theme';
import { useReducedMotion } from './motion';

interface Props {
  ink: Ink;
  face: number;
  sides: number;
  kept: boolean;
  /** Changes with every roll, so the die tumbles again even when the face is the same. */
  rollId: string;
  /** Order in the roll, for a short stagger. */
  index: number;
  size: number;
  ring: 'crit' | 'fumble' | null;
  droppedLabel: string;
}

/**
 * One bone die in the tray: the face big, its size small under it. A dropped die is an empty outline with a struck-
 * through face and the word "dropped", so the state never depends on colour. It lands with a short tumble (transform
 * and opacity on the native driver); with Reduce Motion it simply appears.
 */
export function Die({ ink, face, sides, kept, rollId, index, size, ring, droppedLabel }: Props) {
  const reduced = useReducedMotion();
  const land = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (reduced) { land.setValue(1); return; }
    land.setValue(0);
    const anim = Animated.timing(land, { toValue: 1, duration: 280, delay: Math.min(index, 12) * 18, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true });
    anim.start();
    return () => anim.stop();
  }, [rollId, reduced, index, land]);
  const rotate = land.interpolate({ inputRange: [0, 1], outputRange: [index % 2 === 0 ? '-24deg' : '24deg', '0deg'] });
  const scale = land.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  const digits = String(face).length;
  const faceSize = size * (digits >= 4 ? 0.3 : digits === 3 ? 0.36 : 0.46);
  const ringColor = ring === 'crit' ? ink.crit : ring === 'fumble' ? ink.fumble : 'transparent';
  return (
    <Animated.View style={{ opacity: land, transform: [{ rotate }, { scale }], alignItems: 'center', gap: 4 }}>
      <View style={{ width: size, height: size, borderRadius: size * 0.24, alignItems: 'center', justifyContent: 'center',
        backgroundColor: kept ? ink.bone : 'transparent', borderWidth: ring ? 3 : kept ? 0 : 2,
        borderColor: ring ? ringColor : ink.onTrayMuted, borderStyle: kept ? 'solid' : 'dashed' }}>
        <Text style={[numberText, { color: kept ? ink.boneInk : ink.onTrayMuted, fontSize: faceSize, fontWeight: '800',
          textDecorationLine: kept ? 'none' : 'line-through' }]}>{face}</Text>
        <Text style={{ position: 'absolute', bottom: size * 0.06, color: kept ? ink.boneInk : ink.onTrayMuted, fontSize: Math.max(9, size * 0.16), fontWeight: '600', opacity: 0.75 }}>
          d{sides}
        </Text>
      </View>
      {kept ? null : <Text style={{ color: ink.onTrayMuted, fontSize: 11, fontWeight: '600' }}>{droppedLabel}</Text>}
    </Animated.View>
  );
}
