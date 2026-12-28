import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';

export const credentials = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(12).max(128),
  mode: z.enum(['login', 'register']),
});

export function attemptLimit() {
  const attempts = new Map<string, number>();
  let until = 0;
  let total = 0;
  return (email: string, now = Date.now()) => {
    if (now >= until) {
      until = now + 60_000;
      attempts.clear();
      total = 0;
    }
    const count = attempts.get(email) ?? 0;
    if (total >= 60 || count >= 6) return false;
    attempts.set(email, count + 1);
    total++;
    return true;
  };
}

function derive(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 160 * 1024 ** 2 }, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return ['scrypt-v1', salt.toString('hex'), key.toString('hex')].join('$');
}

export async function verifyPassword(password: string, stored?: string) {
  const [version, salt, expected] = stored?.split('$') ?? [];
  const key = await derive(password, salt ? Buffer.from(salt, 'hex') : randomBytes(16));
  const value = Buffer.from(expected ?? '', 'hex');
  return version === 'scrypt-v1' && value.length === key.length && timingSafeEqual(key, value);
}
