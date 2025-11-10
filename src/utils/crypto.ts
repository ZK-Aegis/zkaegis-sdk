/**
 * Isomorphic crypto utilities that work in both Node.js and browser environments
 * 
 * Requirements:
 * - Modern browsers with Web Crypto API (all current versions)
 * - Node.js 18+ (has globalThis.crypto)
 * - Node.js 16-17: Install @peculiar/webcrypto polyfill
 */

/**
 * Generate cryptographically secure random bytes
 * Works in both Node.js 18+ and modern browsers
 */
export function randomBytes(length: number): Uint8Array {
  if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.getRandomValues) {
    const bytes = new Uint8Array(length);
    globalThis.crypto.getRandomValues(bytes);
    return bytes;
  } 
  
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return bytes;
  }

  throw new Error(
    'Web Crypto API not available. ' +
    'Requires: Modern browser or Node.js 18+. ' +
    'For Node.js 16-17, install @peculiar/webcrypto polyfill.'
  );
}

/**
 * Convert bytes to hex string
 */
export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Generate random hex string of specified length
 */
export function randomHex(length: number): string {
  const bytes = randomBytes(Math.ceil(length / 2));
  const hex = bytesToHex(bytes);
  return hex.slice(0, length);
}
