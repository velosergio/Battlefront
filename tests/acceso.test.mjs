import { expect, test } from 'vitest';
import { credentials, attemptLimit, hashPassword, verifyPassword } from '../src/server/credentials.ts';

test('El acceso normaliza el correo y conserva la contraseña', () => {
  const input = { mode: 'login', email: '  Uno@Example.com ', password: ' 1234567890 ' };
  expect(credentials.parse(input)).toEqual({ ...input, email: 'uno@example.com' });
  for (const invalid of [{ mode: 'admin' }, { email: 'uno' }, { password: 'corta' }]) {
    expect(credentials.safeParse({ ...input, ...invalid }).success).toBe(false);
  }
});

test('El límite de acceso separa cuentas y reinicia la ventana', () => {
  const allowed = attemptLimit();
  for (let i = 0; i < 6; i++) expect(allowed('uno', 0)).toBe(true);
  expect(allowed('uno', 59_999)).toBe(false);
  expect(allowed('dos', 59_999)).toBe(true);
  expect(allowed('uno', 60_000)).toBe(true);
});

test('Se verifica el secreto sin almacenar texto plano y con sal por cuenta', async () => {
  const password = 'Prueba local de credenciales';
  const stored = await hashPassword(password);
  expect(stored).not.toContain(password);
  expect(await hashPassword(password)).not.toEqual(stored);
  expect(await verifyPassword(password, stored)).toBe(true);
  expect(await verifyPassword('otro secreto', stored)).toBe(false);
  expect(await verifyPassword(password)).toBe(false);
}, 30000);
