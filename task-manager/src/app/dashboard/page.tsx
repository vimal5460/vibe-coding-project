import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { getAllTasks } from '@/app/actions/tasks';
import TaskList from '@/components/TaskList';
import Link from 'next/link';

export default async function UserDashboard() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  const tasks = await getAllTasks();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
        {session.user?.role === 'ADMIN' && (
          <Link
            href="/admin"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium"
          >
            Admin Dashboard
          </Link>
        )}
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {session.user?.role === 'ADMIN' ? 'All Tasks' : 'My Assigned Tasks'}
        </h2>
        <TaskList tasks={tasks} isAdmin={session.user?.role === 'ADMIN'} />
      </div>
    </div>
  );
}
