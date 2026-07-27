'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

interface CreateTaskData {
  title: string;
  description?: string;
  assignedToId: string;
  priority: TaskPriority;
  dueDate?: Date;
}

interface UpdateTaskStatusData {
  taskId: string;
  status: TaskStatus;
}

export async function createTask(data: CreateTaskData) {
  const session = await auth();

  if (!session || session.user?.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      assignedToId: data.assignedToId,
      createdById: session.user?.id,
      priority: data.priority,
      dueDate: data.dueDate,
    },
  });

  revalidatePath('/admin');
  revalidatePath('/dashboard');

  return task;
}

export async function updateTaskStatus(data: UpdateTaskStatusData) {
  const session = await auth();

  if (!session) {
    throw new Error('Unauthorized');
  }

  // Users can only update their own tasks, admins can update any
  const task = await prisma.task.findUnique({
    where: { id: data.taskId },
  });

  if (!task) {
    throw new Error('Task not found');
  }

  if (session.user?.role !== 'ADMIN' && task.assignedToId !== session.user?.id) {
    throw new Error('Unauthorized');
  }

  const updatedTask = await prisma.task.update({
    where: { id: data.taskId },
    data: { status: data.status },
  });

  revalidatePath('/dashboard');
  revalidatePath('/admin');

  return updatedTask;
}

export async function getAllTasks() {
  const session = await auth();

  if (!session) {
    throw new Error('Unauthorized');
  }

  if (session.user?.role === 'ADMIN') {
    return await prisma.task.findMany({
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        createdBy: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Regular users only see their assigned tasks
  return await prisma.task.findMany({
    where: { assignedToId: session.user?.id },
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      createdBy: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getUsers() {
  const session = await auth();

  if (!session || session.user?.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  return await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true },
    orderBy: { name: 'asc' },
  });
}

export async function getTaskStats() {
  const session = await auth();

  if (!session || session.user?.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const users = await prisma.user.findMany({
    include: {
      assignedTasks: {
        select: { status: true },
      },
    },
  });

  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    pending: user.assignedTasks.filter((t) => t.status === 'PENDING').length,
    inProgress: user.assignedTasks.filter((t) => t.status === 'IN_PROGRESS').length,
    completed: user.assignedTasks.filter((t) => t.status === 'COMPLETED').length,
    total: user.assignedTasks.length,
  }));
}
