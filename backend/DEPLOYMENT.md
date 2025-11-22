# Backend Deployment Guide

This guide covers deploying the HRMS backend to various platforms.

## Prerequisites

- Git repository set up
- Environment variables configured
- Database ready (PostgreSQL recommended for production)

## Environment Variables

Set these environment variables in your deployment platform:

```env
NODE_ENV=production
PORT=5000
DB_DIALECT=postgres
DB_HOST=your_db_host
DB_PORT=5432
DB_USER=your_db_user
DB_PASS=your_db_password
DB_NAME=hrms_db
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
```

**Important:** 
- Use PostgreSQL for production (not SQLite)
- Generate a strong, random JWT_SECRET (minimum 32 characters)
- Never commit `.env` files or secrets to version control

## Deployment Platforms

### 1. Railway

1. Go to [Railway](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables in the Variables tab
5. Add a PostgreSQL database service
6. Railway will automatically detect and deploy using `railway.json`

**Database Setup:**
- Add PostgreSQL service in Railway
- Copy connection details to environment variables
- Migrations run automatically on deploy (via postinstall script)

### 2. Render

1. Go to [Render](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variables
6. Add PostgreSQL database (separate service)
7. Render will use `render.yaml` if present

**Database Setup:**
- Create PostgreSQL database in Render
- Use connection string or individual variables
- Run migrations: `npx sequelize-cli db:migrate` (first deploy)

### 3. Heroku

1. Install Heroku CLI: `npm install -g heroku`
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add PostgreSQL: `heroku addons:create heroku-postgresql:hobby-dev`
5. Set environment variables:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set DB_DIALECT=postgres
   ```
6. Deploy: `git push heroku main`
7. Run migrations: `heroku run npx sequelize-cli db:migrate`

**Note:** Heroku uses `Procfile` for process configuration.

### 4. Vercel (Serverless)

1. Install Vercel CLI: `npm i -g vercel`
2. Create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "src/index.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "src/index.js"
       }
     ]
   }
   ```
3. Deploy: `vercel --prod`

**Note:** Serverless may have limitations with Sequelize connections. Consider connection pooling.

### 5. DigitalOcean App Platform

1. Go to [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)
2. Create new app from GitHub
3. Configure:
   - **Build Command:** `npm install`
   - **Run Command:** `npm start`
4. Add PostgreSQL database component
5. Set environment variables
6. Deploy

### 6. Docker Deployment

1. Build image:
   ```bash
   docker build -t hrms-backend .
   ```

2. Run container:
   ```bash
   docker run -p 5000:5000 \
     -e NODE_ENV=production \
     -e DB_DIALECT=postgres \
     -e DB_HOST=your_db_host \
     -e DB_USER=your_user \
     -e DB_PASS=your_pass \
     -e DB_NAME=hrms_db \
     -e JWT_SECRET=your_secret \
     hrms-backend
   ```

3. Or use docker-compose (create `docker-compose.yml`):
   ```yaml
   version: '3.8'
   services:
     backend:
       build: .
       ports:
         - "5000:5000"
       environment:
         - NODE_ENV=production
         - DB_DIALECT=postgres
         - DB_HOST=db
         - DB_USER=postgres
         - DB_PASS=postgres
         - DB_NAME=hrms_db
         - JWT_SECRET=your_secret
       depends_on:
         - db
     db:
       image: postgres:15
       environment:
         - POSTGRES_USER=postgres
         - POSTGRES_PASSWORD=postgres
         - POSTGRES_DB=hrms_db
       volumes:
         - postgres_data:/var/lib/postgresql/data
   volumes:
     postgres_data:
   ```

## Post-Deployment Steps

1. **Run Migrations:**
   ```bash
   npx sequelize-cli db:migrate
   ```

2. **Verify Health Check:**
   ```bash
   curl https://your-app-url/api/health
   ```

3. **Test Authentication:**
   ```bash
   curl -X POST https://your-app-url/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"orgName":"Test","adminName":"Admin","email":"test@example.com","password":"password123"}'
   ```

## Production Checklist

- [ ] Environment variables set (especially JWT_SECRET)
- [ ] PostgreSQL database configured
- [ ] Migrations run successfully
- [ ] CORS configured for frontend domain
- [ ] HTTPS enabled
- [ ] Health check endpoint working
- [ ] Error logging configured
- [ ] Database backups enabled
- [ ] Monitoring/logging service configured

## Troubleshooting

### Database Connection Issues
- Verify database credentials
- Check database is accessible from deployment platform
- Ensure firewall rules allow connections
- Verify `DB_DIALECT=postgres` is set

### Migration Failures
- Run migrations manually: `npx sequelize-cli db:migrate`
- Check database permissions
- Verify Sequelize configuration

### Port Issues
- Most platforms set PORT automatically
- Don't hardcode port 5000 in production
- Use `process.env.PORT || 5000`

### Build Failures
- Ensure all dependencies are in `dependencies` (not just `devDependencies`)
- Check Node.js version compatibility
- Review build logs for specific errors

## Security Best Practices

1. **Never commit secrets** - Use environment variables
2. **Use strong JWT_SECRET** - Generate with: `openssl rand -base64 32`
3. **Enable HTTPS** - Most platforms do this automatically
4. **Configure CORS** - Restrict to your frontend domain
5. **Database Security** - Use connection strings with SSL
6. **Rate Limiting** - Consider adding rate limiting middleware
7. **Input Validation** - Validate all user inputs
8. **Error Handling** - Don't expose sensitive error details

## Monitoring

Consider adding:
- Application monitoring (Sentry, LogRocket)
- Uptime monitoring (UptimeRobot, Pingdom)
- Database monitoring
- Performance monitoring (New Relic, Datadog)

## Support

For deployment issues, check:
- Platform-specific documentation
- Application logs in deployment dashboard
- Database connection logs
- Network/firewall configurations

