import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { attemptLimit, credentials, hashPassword, verifyPassword } from './credentials';
import { db } from './db';

const allowed = attemptLimit();

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt', maxAge: 60 * 60 * 12 },
  pages: { signIn: '/' },
  providers: [
    Credentials({
      credentials: { email: {}, password: {}, mode: {} },
      async authorize(input) {
        const result = credentials.safeParse(input);
        if (!result.success || !allowed(result.data.email)) return null;
        const { email, password, mode } = result.data;
        const users = db().user;
        if (mode === 'register') {
          const passwordHash = await hashPassword(password);
          try {
            return await users.create({
              data: { email, passwordHash },
              select: { id: true, email: true },
            });
          } catch (error) {
            if (error instanceof Error && 'code' in error && error.code === 'P2002') return null;
            throw error;
          }
        }
        const user = await users.findUnique({ where: { email } });
        const valid = await verifyPassword(password, user?.passwordHash);
        return user && valid ? { id: user.id, email: user.email } : null;
      },
    }),
  ],
});
