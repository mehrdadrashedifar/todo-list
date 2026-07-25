# TaskFlow

A modern task management application built with Laravel 13, Inertia.js, and React. Manage your todos with a beautiful, playful UI featuring priority tracking, status management, and powerful filtering.

## Tech Stack

- **Backend:** Laravel 13, PHP 8.3+, SQLite/MySQL
- **Frontend:** React 18, Inertia.js v2, Tailwind CSS 3
- **Auth:** Laravel Breeze, Laravel Sanctum
- **Build:** Vite 8
- **UI Components:** Headless UI, Custom component library

## Features

- **Todo CRUD** — Create, read, update, and delete tasks
- **Status Tracking** — Pending, In Progress, Completed, Cancelled
- **Priority Levels** — Low, Medium, High with color-coded indicators
- **Search & Filter** — Search by title, filter by status and priority
- **Pagination** — Paginated task lists with query string preservation
- **Role-Based Access** — Admin and User roles with policy-based authorization
- **Soft Deletes** — Todos are soft-deleted for data safety
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Flash Messages** — Auto-dismissing success/error notifications

## Screenshots

The app features a playful purple-themed design with:
- Gradient backgrounds and frosted glass effects
- Color-coded status badges and priority indicators
- Responsive grid layouts for task lists
- Clean form designs with validation feedback

## Prerequisites

- PHP 8.3 or higher
- Composer
- Node.js 18+ and npm
- SQLite (default) or MySQL/PostgreSQL

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-username/task-list.git
cd task-list
```

2. **Install PHP dependencies**

```bash
composer install
```

3. **Install JavaScript dependencies**

```bash
npm install
```

4. **Environment setup**

```bash
cp .env.example .env
php artisan key:generate
```

5. **Configure database**

Edit `.env` to set your database configuration. The default uses SQLite:

```env
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

6. **Run migrations and seeders**

```bash
php artisan migrate --seed
```

7. **Build frontend assets**

```bash
npm run build
```

8. **Start the development server**

```bash
php artisan serve
```

Or use the all-in-one dev command:

```bash
composer dev
```

This starts the server, queue worker, logs, and Vite dev server concurrently.

## Default Users

After seeding, you can log in with:

| Role  | Email            | Password  |
|-------|------------------|-----------|
| Admin | admin@example.com | password |
| User  | user@example.com  | password |

## Project Structure

```
├── app/
│   ├── Enums/           # TodoStatus, TodoPriority, UserRole
│   ├── Http/
│   │   ├── Controllers/ # TodoController, ProfileController
│   │   ├── Middleware/   # HandleInertiaRequests, EnsureUserIsActive, EnsureUserIsAdmin
│   │   └── Requests/    # StoreTodoRequest, UpdateTodoRequest
│   ├── Models/          # Todo, Users
│   └── Policies/        # TodoPolicy
├── database/
│   ├── factories/       # TodoFactory
│   ├── migrations/      # Database migrations
│   └── seeders/         # AdminUserSeeder, UserSeeder, TodoSeeder
├── resources/
│   ├── js/
│   │   ├── Components/  # Reusable UI components
│   │   ├── Layouts/     # AuthenticatedLayout, GuestLayout
│   │   └── Pages/       # Inertia page components
│   │       ├── Auth/    # Login, Register, ForgotPassword, etc.
│   │       ├── Profile/ # Profile editing
│   │       └── Todos/   # Todo CRUD pages
│   └── css/             # Tailwind CSS entry point
└── routes/
    ├── web.php          # Web routes
    ├── auth.php         # Authentication routes
    └── admin.php        # Admin routes
```

## Todo Model Schema

| Field         | Type      | Description                    |
|---------------|-----------|--------------------------------|
| id            | bigint    | Primary key                    |
| user_id       | bigint    | Foreign key to users           |
| title         | string    | Task title (max 150 chars)     |
| description   | text      | Optional task description      |
| status        | enum      | pending, in_progress, completed, cancelled |
| priority      | enum      | low, medium, high              |
| due_at        | datetime  | Optional due date              |
| completed_at  | datetime  | Completion timestamp           |
| created_at    | datetime  | Creation timestamp             |
| updated_at    | datetime  | Last update timestamp          |
| deleted_at    | datetime  | Soft delete timestamp          |

## API Routes

| Method | URI                  | Description          |
|--------|----------------------|----------------------|
| GET    | /                    | Welcome page         |
| GET    | /dashboard           | Dashboard            |
| GET    | /todos               | List todos           |
| GET    | /todos/create        | Create todo form     |
| POST   | /todos               | Store new todo       |
| GET    | /todos/{todo}        | View todo            |
| GET    | /todos/{todo}/edit   | Edit todo form       |
| PUT    | /todos/{todo}        | Update todo          |
| DELETE | /todos/{todo}        | Delete todo          |
| GET    | /profile             | Profile settings     |
| PATCH  | /profile             | Update profile       |
| DELETE | /profile             | Delete account       |

## Authorization

The app uses Laravel Policies for authorization:

- **Admin users** can access all todos (bypass via `TodoPolicy::before()`)
- **Regular users** can only manage their own todos
- **Active users** can create and view todos
- **Inactive users** are logged out and redirected

## Available Scripts

| Command           | Description                              |
|-------------------|------------------------------------------|
| `composer dev`    | Start all dev services concurrently      |
| `composer setup`  | Full project setup (install, migrate, build) |
| `composer test`   | Run test suite                           |
| `npm run dev`     | Start Vite dev server                    |
| `npm run build`   | Build production assets                  |

## License

MIT License. See [LICENSE](LICENSE) for details.
