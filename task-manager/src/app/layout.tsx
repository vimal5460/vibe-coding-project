import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { auth, signOut } from '@/auth';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Task Manager',
  description: 'Team task management application',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/dashboard" className="text-xl font-bold text-indigo-600">
                  Task Manager
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                {session && (
                  <>
                    <span className="text-sm text-gray-500">
                      {session.user?.name} ({session.user?.role})
                    </span>
                    <form
                      action={async () => {
                        'use server';
                        await signOut({ redirectTo: '/login' });
                      }}
                    >
                      <button
                        type="submit"
                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                      >
                        Sign Out
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
