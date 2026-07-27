import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { getAllTasks, getUsers, getTaskStats } from '@/app/actions/tasks';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import StatsCard from '@/components/StatsCard';

export default async function AdminDashboard() {
  const session = await auth();

  if (!session || session.user?.role !== 'ADMIN') {
    redirect('/dashboard');
  }

  const [tasks, users, stats] = await Promise.all([
    getAllTasks(),
    getUsers(),
    getTaskStats(),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tasks"
          value={tasks.length}
          color="blue"
        />
        <StatsCard
          title="Pending"
          value={tasks.filter((t) => t.status === 'PENDING').length}
          color="yellow"
        />
        <StatsCard
          title="In Progress"
          value={tasks.filter((t) => t.status === 'IN_PROGRESS').length}
          color="blue"
        />
        <StatsCard
          title="Completed"
          value={tasks.filter((t) => t.status === 'COMPLETED').length}
          color="green"
        />
      </div>

      {/* User Stats Table */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">User Task Stats</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pending
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  In Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Completed
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.map((stat) => (
                <tr key={stat.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {stat.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.pending}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.inProgress}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.completed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Task Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Task</h2>
        <TaskForm users={users} />
      </div>

      {/* Task List */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">All Tasks</h2>
        <TaskList tasks={tasks} isAdmin={true} />
      </div>
    </div>
  );
}
