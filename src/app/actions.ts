'use server';

import { AuthError } from 'next-auth';
import { signIn, signOut } from '../server/auth';
import { credentials } from '../server/credentials';

export async function enter(_: string, form: FormData) {
  const parsed = credentials.safeParse(Object.fromEntries(form));
  if (!parsed.success) return 'Revisa el correo y usa una contraseña de 12 a 128 caracteres.';
  try {
    await signIn('credentials', { ...parsed.data, redirectTo: '/' });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    if (error.type === 'CredentialsSignin') {
      return 'No se pudo acceder. Revisa los datos o espera un minuto y vuelve a intentarlo.';
    }
    return 'El servicio de acceso no está disponible. Inténtalo más tarde.';
  }
  return '';
}

export async function logout() {
  await signOut({ redirectTo: '/' });
}
