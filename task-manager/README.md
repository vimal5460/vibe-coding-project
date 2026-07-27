# Task Manager - Full-Stack Web Application

A team task management application built with Next.js 14 (App Router), TypeScript, Prisma ORM, and NextAuth.js.

## Features

- **Authentication**: NextAuth.js with Credentials provider (email + password)
- **Database**: Prisma ORM with PostgreSQL (Neon or Vercel Postgres compatible)
- **Roles**: Admin and User roles with role-based access control
- **Task Management**: Create, assign, and update tasks with status tracking
- **Dashboards**: Admin dashboard with all tasks and user stats, User dashboard with assigned tasks
- **UI**: Clean, minimal design with Tailwind CSS and custom components

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS v4
- **Deployment**: Vercel (free tier compatible)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (Neon, Vercel Postgres, or local)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd task-manager
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database URL and NextAuth secret:
```env
DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a NextAuth secret:
```bash
openssl rand -hex 32
```

4. Generate Prisma client and run migrations:
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

After seeding the database, you can log in with:

- **Admin**: `admin@taskmanager.com` / `password123`
- **Users**: `alice@taskmanager.com`, `bob@taskmanager.com`, etc. / `password123`

## Project Structure

```
task-manager/
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Seed data
│   └── config.ts          # Prisma configuration
├── src/
│   ├── app/
│   │   ├── api/auth/      # NextAuth.js API routes
│   │   ├── actions/       # Server Actions
│   │   ├── admin/         # Admin dashboard
│   │   ├── dashboard/     # User dashboard
│   │   ├── login/         # Login page
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── auth.ts            # Auth utilities
│   ├── components/        # React components
│   ├── lib/               # Utilities (Prisma client)
│   └── middleware.ts      # Route protection
├── .env.example           # Environment variables template
├── vercel.json            # Vercel configuration
└── package.json
```

## Database Schema

### User Model
- `id`: String (cuid)
- `name`: String
- `email`: String (unique)
- `password`: String (hashed)
- `role`: UserRole (ADMIN | USER)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Task Model
- `id`: String (cuid)
- `title`: String
- `description`: String?
- `assignedTo`: User (relation)
- `createdBy`: User (relation)
- `status`: TaskStatus (PENDING | IN_PROGRESS | COMPLETED)
- `priority`: TaskPriority (LOW | MEDIUM | HIGH)
- `dueDate`: DateTime?
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio

## Deployment to Vercel

1. Push your code to a GitHub repository
2. Import the project in Vercel
3. Add environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NEXTAUTH_SECRET`: Your NextAuth secret
   - `NEXTAUTH_URL`: Your production URL
4. Deploy!

### Vercel Postgres Setup

1. Create a Vercel Postgres database in your Vercel project
2. Copy the connection string from the Vercel dashboard
3. Add it as `DATABASE_URL` environment variable

### Neon Setup

1. Create a free database on [Neon](https://neon.tech)
2. Copy the connection string (include `?sslmode=require`)
3. Add it as `DATABASE_URL` environment variable

## License

MIT
