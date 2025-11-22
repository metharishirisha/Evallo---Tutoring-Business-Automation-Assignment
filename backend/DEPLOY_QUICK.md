# Quick Deployment Guide

## 🚀 Fastest Way to Deploy

### Railway (Recommended - Easiest)

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add PostgreSQL database service
5. Set environment variables:
   ```
   NODE_ENV=production
   DB_DIALECT=postgres
   JWT_SECRET=<generate with: openssl rand -base64 32>
   ```
6. Railway auto-detects and deploys! ✨

### Render

1. Go to [render.com](https://render.com)
2. New → Web Service → Connect GitHub
3. Settings:
   - Build: `npm install`
   - Start: `npm start`
4. Add PostgreSQL database
5. Set environment variables
6. Deploy!

### Heroku

```bash
heroku create your-app-name
heroku addons:create heroku-postgresql:hobby-dev
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=$(openssl rand -base64 32)
git push heroku main
heroku run npx sequelize-cli db:migrate
```

## 📋 Required Environment Variables

```env
NODE_ENV=production
PORT=5000
DB_DIALECT=postgres
DB_HOST=<your_db_host>
DB_PORT=5432
DB_USER=<your_db_user>
DB_PASS=<your_db_password>
DB_NAME=hrms_db
JWT_SECRET=<strong_random_string_min_32_chars>
FRONTEND_URL=<your_frontend_url>
```

## ✅ Post-Deployment Checklist

- [ ] Run migrations: `npx sequelize-cli db:migrate`
- [ ] Test health endpoint: `curl https://your-app/api/health`
- [ ] Test registration endpoint
- [ ] Update frontend API URL
- [ ] Configure CORS for your frontend domain

## 🔒 Security Reminders

- Use PostgreSQL (not SQLite) in production
- Generate strong JWT_SECRET
- Never commit `.env` files
- Enable HTTPS
- Configure CORS properly

See `DEPLOYMENT.md` for detailed instructions.

