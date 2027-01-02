import * as Crypto from 'expo-crypto';
import { fairFrom, type Random } from './core/dice';

/**
 * Dice faces come from the operating system's secure random source (expo-crypto getRandomValues), drawn 64 words at a
 * time, with rejection sampling in `fairFrom` so no face is favoured.
 */
const buffer = new Uint32Array(64);
let next = buffer.length;

function word(): number {
  if (next >= buffer.length) {
    Crypto.getRandomValues(buffer);
    next = 0;
  }
  const w = buffer[next] ?? 0;
  next += 1;
  return w;
}

export const secureRandom: Random = fairFrom(word);
