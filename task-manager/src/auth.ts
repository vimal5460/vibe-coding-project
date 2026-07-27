import NextAuth from 'next-auth';
import { auth as authConfig } from './app/api/auth/[...nextauth]/route';

export const { handlers, signIn, signOut, auth } = NextAuth(authConfig);

export async function getSession() {
  return await auth();
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    throw new Error('Unauthorized');
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  if (session.user?.role !== 'ADMIN') {
    throw new Error('Forbidden');
  }
  return session;
}
