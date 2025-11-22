# Quick Start Guide

Get the HRMS system up and running in 5 minutes!

## Prerequisites Check

- [ ] Node.js v18+ installed (`node --version`)
- [ ] PostgreSQL installed and running
- [ ] Database created: `CREATE DATABASE hrms_db;`

## Step-by-Step Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Copy the example environment file and edit it:

```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On Linux/Mac
cp .env.example .env
```

Edit `backend/.env` with your database credentials:

```env
DB_USER=postgres
DB_PASS=your_password
DB_NAME=hrms_db
JWT_SECRET=change_this_to_a_random_string_at_least_32_characters_long
```

### 3. Run Database Migrations

```bash
cd backend
npx sequelize-cli db:migrate
```

### 4. (Optional) Seed Test Data

```bash
npx sequelize-cli db:seed:all
```

This creates:
- Organisation: "Test Organisation"
- User: `admin@test.com` / `password123`
- 2 sample employees
- 2 sample teams

### 5. Start Backend Server

```bash
cd backend
npm run dev
```

Backend should be running on `http://localhost:5000`

### 6. Install Frontend Dependencies

Open a **new terminal**:

```bash
cd frontend
npm install
```

### 7. Start Frontend Server

```bash
npm run dev
```

Frontend should be running on `http://localhost:3000`

## Access the Application

1. Open your browser: `http://localhost:3000`
2. Either:
   - **Register** a new organisation, OR
   - **Login** with test credentials: `admin@test.com` / `password123`

## Troubleshooting

### "Cannot connect to database"
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database exists: `CREATE DATABASE hrms_db;`

### "Port 5000 already in use"
- Change `PORT` in `backend/.env`
- Or stop the process using port 5000

### "Port 3000 already in use"
- Change port in `frontend/vite.config.js`
- Or stop the process using port 3000

### Migrations fail
- Make sure database exists
- Check database user has proper permissions
- Verify `.env` file is in `backend/` directory

## Next Steps

- Create employees and teams
- Assign employees to teams
- View audit logs
- Explore the API endpoints

Happy coding! 🚀

