import * as Crypto from 'expo-crypto';

/** A random id for a roll or saved roll (UUID v4 text, which the parser accepts). */
export function newId(): string {
  return Crypto.randomUUID();
}
