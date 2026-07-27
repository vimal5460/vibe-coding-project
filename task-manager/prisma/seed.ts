import { PrismaClient, UserRole, TaskPriority } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hash password for all users
  const password = await bcrypt.hash('password123', 10);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@taskmanager.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@taskmanager.com',
      password,
      role: UserRole.ADMIN,
    },
  });

  // Create 9 regular users
  const users = [
    { name: 'Alice Johnson', email: 'alice@taskmanager.com' },
    { name: 'Bob Smith', email: 'bob@taskmanager.com' },
    { name: 'Charlie Brown', email: 'charlie@taskmanager.com' },
    { name: 'Diana Prince', email: 'diana@taskmanager.com' },
    { name: 'Ethan Hunt', email: 'ethan@taskmanager.com' },
    { name: 'Fiona Green', email: 'fiona@taskmanager.com' },
    { name: 'George Wilson', email: 'george@taskmanager.com' },
    { name: 'Hannah Baker', email: 'hannah@taskmanager.com' },
    { name: 'Ian Curtis', email: 'ian@taskmanager.com' },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        name: user.name,
        email: user.email,
        password,
        role: UserRole.USER,
      },
    });
  }

  // Create some sample tasks
  const allUsers = await prisma.user.findMany();
  
  if (allUsers.length >= 2) {
    // Assign some tasks to users
    const sampleTasks = [
      { title: 'Setup project repository', description: 'Initialize Git repository and configure CI/CD', assignedToId: allUsers[1].id, createdById: admin.id, priority: TaskPriority.HIGH },
      { title: 'Design database schema', description: 'Create Prisma schema with all required models', assignedToId: allUsers[2].id, createdById: admin.id, priority: TaskPriority.HIGH },
      { title: 'Implement authentication', description: 'Setup NextAuth.js with Credentials provider', assignedToId: allUsers[3].id, createdById: admin.id, priority: TaskPriority.HIGH },
      { title: 'Create admin dashboard', description: 'Build dashboard for task management', assignedToId: allUsers[4].id, createdById: admin.id, priority: TaskPriority.MEDIUM },
      { title: 'Develop user dashboard', description: 'Create view for users to see their tasks', assignedToId: allUsers[5].id, createdById: admin.id, priority: TaskPriority.MEDIUM },
      { title: 'Add task filtering', description: 'Implement filters by status and user', assignedToId: allUsers[6].id, createdById: admin.id, priority: TaskPriority.MEDIUM },
      { title: 'Style the application', description: 'Apply Tailwind CSS styling', assignedToId: allUsers[7].id, createdById: admin.id, priority: TaskPriority.LOW },
      { title: 'Write tests', description: 'Add unit and integration tests', assignedToId: allUsers[8].id, createdById: admin.id, priority: TaskPriority.LOW },
      { title: 'Deploy to Vercel', description: 'Configure and deploy the application', assignedToId: allUsers[9].id, createdById: admin.id, priority: TaskPriority.LOW },
    ];

    for (const task of sampleTasks) {
      await prisma.task.upsert({
        where: { id: task.title },
        update: {},
        create: {
          title: task.title,
          description: task.description,
          assignedToId: task.assignedToId,
          createdById: task.createdById,
          priority: task.priority,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        },
      });
    }
  }

  console.log('Seed completed!');
  console.log('Admin user:', admin.email, '/ Password: password123');
  console.log('All users can login with their email and password: password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
