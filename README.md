# HRMS - Human Resource Management System

A full-stack Human Resource Management System built with React (frontend) and Node.js/Express (backend), featuring employee and team management with audit logging.

> **Quick Start:** This project uses **SQLite by default** for development, so you can get started immediately without installing PostgreSQL! Just run `npm install` and `npm run dev` in both backend and frontend directories.

## Features

- **Organisation Management**: Create and manage organisation accounts
- **Authentication**: JWT-based authentication with secure password hashing
- **Employee Management**: Full CRUD operations for employees
- **Team Management**: Full CRUD operations for teams
- **Team Assignments**: Many-to-many relationship between employees and teams
- **Audit Logging**: Complete operation logging for all actions (login, CRUD, assignments)
- **Multi-tenant**: Data isolation per organisation

## Tech Stack

### Backend
- Node.js (v18+)
- Express.js
- **SQLite** (development) / **PostgreSQL** (production)
- Sequelize ORM
- JWT Authentication
- bcrypt for password hashing

### Frontend
- React 18
- React Router
- Axios
- Vite

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- **SQLite** (included via sqlite3 package - no installation needed for development)
- **PostgreSQL** (optional, for production use)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Evallo
```

### 2. Database Setup

**For Development (SQLite - Recommended):**

The project uses SQLite by default for development, which requires no database server installation. The database file will be created automatically.

1. Create `backend/.env` file with SQLite configuration:

```env
PORT=5000
DB_DIALECT=sqlite
DB_STORAGE=./database.sqlite
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
NODE_ENV=development
```

**For Production (PostgreSQL - Optional):**

If you prefer to use PostgreSQL for development or production:

1. Create a PostgreSQL database:

```sql
CREATE DATABASE hrms_db;
```

2. Update `backend/.env` with PostgreSQL configuration:

```env
PORT=5000
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your_password
DB_NAME=hrms_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
NODE_ENV=development
```

### 3. Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Run database migrations (this will create the SQLite database file automatically):

```bash
npx sequelize-cli db:migrate
```

4. (Recommended) Seed test data:

```bash
npx sequelize-cli db:seed:all
```

This will create:
- A test organisation: "Test Organisation"
- A test user: `admin@test.com` / `password123`
- 2 sample employees
- 2 sample teams

5. Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 4. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

### First Time Setup

1. Open your browser and navigate to `http://localhost:3000`
2. Click "Register Organisation" to create a new organisation account
3. Fill in:
   - Organisation Name
   - Admin Name
   - Email
   - Password
4. After registration, you'll be automatically logged in

### Using the Application

- **Dashboard**: View statistics (employees, teams, logs)
- **Employees**: Create, edit, delete employees and assign them to teams
- **Teams**: Create, edit, delete teams
- **Logs**: View audit trail of all operations

### Test Account (if seeded)

- Email: `admin@test.com`
- Password: `password123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new organisation
- `POST /api/auth/login` - Login user

### Employees
- `GET /api/employees` - List all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Teams
- `GET /api/teams` - List all teams
- `GET /api/teams/:id` - Get team by ID
- `POST /api/teams` - Create team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team
- `POST /api/teams/:teamId/assign` - Assign employee to team
- `DELETE /api/teams/:teamId/unassign` - Unassign employee from team

### Logs
- `GET /api/logs` - Get audit logs (with optional filters: userId, action, startDate, endDate)

All endpoints except `/api/auth/*` require authentication via JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

## Project Structure

```
Evallo/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── employeeController.js
│   │   │   ├── teamController.js
│   │   │   └── logController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── migrations/
│   │   │   ├── 001-create-organisations.js
│   │   │   ├── 002-create-users.js
│   │   │   ├── 003-create-employees.js
│   │   │   ├── 004-create-teams.js
│   │   │   ├── 005-create-employee-teams.js
│   │   │   └── 006-create-logs.js
│   │   ├── models/
│   │   │   ├── index.js
│   │   │   ├── Organisation.js
│   │   │   ├── User.js
│   │   │   ├── Employee.js
│   │   │   ├── Team.js
│   │   │   ├── EmployeeTeam.js
│   │   │   └── Log.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── employees.js
│   │   │   ├── teams.js
│   │   │   └── logs.js
│   │   ├── seeders/
│   │   │   └── 001-seed-test-data.js
│   │   ├── db.js
│   │   └── index.js
│   ├── database.sqlite
│   ├── .env
│   ├── .sequelizerc
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── TeamForm.jsx
│   │   │   └── EmployeeAssignModal.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── RegisterOrg.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Teams.jsx
│   │   │   └── Logs.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Database Schema

### Tables
- `organisations` - Organisation records
- `users` - User accounts (belong to organisations)
- `employees` - Employee records (belong to organisations)
- `teams` - Team records (belong to organisations)
- `employee_teams` - Join table for many-to-many relationship
- `logs` - Audit trail logs

**Note:** The database schema is compatible with both SQLite (development) and PostgreSQL (production). The migrations automatically adapt to the selected database dialect.

## Development

### Backend Development

- Run in development mode with hot reload: `npm run dev`
- Run migrations: `npx sequelize-cli db:migrate`
- Rollback last migration: `npx sequelize-cli db:migrate:undo`
- Create new migration: `npx sequelize-cli migration:generate --name migration-name`
- **SQLite database file:** `backend/database.sqlite` (created automatically after first migration)
- **Reset database:** Delete `database.sqlite` and run migrations again

### Frontend Development

- Development server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

## Security Notes

- Change `JWT_SECRET` in production to a strong, random string (minimum 32 characters)
- Use environment variables for all sensitive data
- In production, consider using httpOnly cookies instead of localStorage for tokens
- Implement rate limiting for authentication endpoints
- Use HTTPS in production
- **For production:** Use PostgreSQL instead of SQLite for better performance and concurrent access
- Never commit `.env` files or `database.sqlite` to version control

## Troubleshooting

### Database Connection Issues (SQLite)
- Ensure the `backend` directory has write permissions (for creating `database.sqlite`)
- If database file is corrupted, delete `database.sqlite` and run migrations again
- Check that `DB_STORAGE` path in `.env` is correct

### Database Connection Issues (PostgreSQL)
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE hrms_db;`
- Verify `DB_DIALECT=postgres` is set in `.env`

### Migration Issues
- Make sure all previous migrations have run
- Check database connection
- Verify Sequelize configuration
- For SQLite: Ensure the database file path is correct
- For PostgreSQL: Verify connection credentials

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

### Switching Between SQLite and PostgreSQL
- Update `DB_DIALECT` in `.env` (`sqlite` or `postgres`)
- For PostgreSQL: Add `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`
- For SQLite: Add `DB_STORAGE` (path to SQLite file)
- Run migrations again: `npx sequelize-cli db:migrate`

## License

This project is for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!

