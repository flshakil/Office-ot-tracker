// PIN lock helpers. New locks use PBKDF2 with a random salt; old (SHA-256 / djb2) locks still unlock and are upgraded.
const ITER = 250000;
const hex = (b) => Array.from(new Uint8Array(b)).map((x) => ('0' + x.toString(16)).slice(-2)).join('');
const canSubtle = () => typeof crypto !== 'undefined' && !!crypto.subtle && typeof TextEncoder !== 'undefined';

async function legacy(p) {
  const s = 'otv1|' + p;
  if (canSubtle()) return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return 'd' + h;
}
async function pbkdf2(pin, saltHex, iter) {
  const salt = new Uint8Array((saltHex.match(/../g) || []).map((x) => parseInt(x, 16)));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, key, 256));
}
export async function makeLock(pin) {
  if (!canSubtle()) throw new Error('secure-context');
  const s = hex(crypto.getRandomValues(new Uint8Array(16)));
  return { v: 2, s, i: ITER, h: await pbkdf2(pin, s, ITER) };
}
/** Returns { ok, upgrade? } — upgrade is a new lock object to store when an old-style lock was verified. */
export async function checkLock(lock, pin) {
  if (!lock || typeof lock.h !== 'string') return { ok: false };
  if (lock.v === 2 && canSubtle()) return { ok: (await pbkdf2(pin, lock.s, Math.min(+lock.i || ITER, 2e6))) === lock.h };
  const ok = (await legacy(pin)) === lock.h;
  if (!ok) return { ok: false };
  try { return { ok: true, upgrade: canSubtle() ? await makeLock(pin) : undefined }; } catch { return { ok: true }; }
}
