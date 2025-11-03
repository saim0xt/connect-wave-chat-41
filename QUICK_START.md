# 🚀 Quick Start Guide - Project Titan

Get up and running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need 20+)
node --version

# Check npm
npm --version

# Check if PostgreSQL is installed
psql --version

# Check if Redis is installed
redis-cli --version
```

## Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

## Step 2: Set Up Environment Variables

### Frontend (.env)
```bash
cat > .env << 'EOF'
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Project Titan
VITE_APP_URL=http://localhost:5173
EOF
```

### Backend (backend/.env)
```bash
cat > backend/.env << 'EOF'
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173

DATABASE_URL=postgresql://postgres:password@localhost:5432/project_titan
REDIS_URL=redis://localhost:6379

JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=dev-refresh-secret
REFRESH_TOKEN_EXPIRES_IN=30d

SENDGRID_API_KEY=
EMAIL_FROM=noreply@projecttitan.com

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

LOG_LEVEL=info
EOF
```

## Step 3: Set Up Database

```bash
# Create database
createdb project_titan

# Or using psql
psql -U postgres -c "CREATE DATABASE project_titan;"

# Run schema
psql project_titan < backend/src/database/schema.sql

# Seed data
cd backend
npm run seed
cd ..
```

## Step 4: Start Services

### Option A: Using Multiple Terminals

**Terminal 1 - Redis:**
```bash
redis-server
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend:**
```bash
npm run dev
```

### Option B: Using tmux (Linux/Mac)

```bash
# Start all services in tmux
tmux new-session -d -s titan 'redis-server'
tmux split-window -h -t titan 'cd backend && npm run dev'
tmux split-window -v -t titan 'npm run dev'
tmux attach -t titan
```

## Step 5: Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## Step 6: Create Your First Account

1. Go to http://localhost:5173
2. Click "Get Started" or "Sign Up"
3. Create an account with your email
4. You'll be redirected to the dashboard

## Step 7: Install Browser Extension

1. Open Chrome/Edge
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `extension` folder from this project
6. The extension icon should appear in your toolbar

## Step 8: Track Your First Item

### Via Dashboard:
1. Click "Track New Item" button
2. Paste a product URL (e.g., from Amazon, Udemy, etc.)
3. Set an optional price alert threshold
4. Click "Add Item"

### Via Extension:
1. Navigate to any product page
2. Click the floating "Track Price" button
3. Or click the extension icon and use the popup

## 🎉 You're All Set!

Your Project Titan installation is complete. Here's what you can do next:

### Explore Features:
- ✅ Track multiple items
- ✅ View price history charts
- ✅ Get AI price predictions
- ✅ Set up price alerts
- ✅ Analyze deal authenticity

### Test the Extension:
- Visit popular e-commerce sites
- Try tracking different types of products
- Test the notification system

### Customize:
- Update your profile
- Adjust notification preferences
- Explore analytics

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check if PostgreSQL is running
pg_isready

# Restart PostgreSQL
# Mac: brew services restart postgresql
# Linux: sudo systemctl restart postgresql
```

### Redis Connection Error
```bash
# Check if Redis is running
redis-cli ping

# Should return: PONG

# Restart Redis
# Mac: brew services restart redis
# Linux: sudo systemctl restart redis
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Extension Not Loading
1. Make sure you're in Developer mode
2. Check for errors in `chrome://extensions/`
3. Try reloading the extension
4. Check browser console for errors

## 📚 Next Steps

- Read the full [PROJECT_TITAN_README.md](./PROJECT_TITAN_README.md)
- Explore the API documentation
- Check out the database schema
- Customize the UI theme
- Set up production deployment

## 💡 Tips

1. **Use the browser extension** for the best experience
2. **Set price alerts** to get notified of deals
3. **Check predictions** before making purchases
4. **Track subscription services** to avoid overpaying
5. **Use the analytics** to understand price trends

## 🆘 Need Help?

- Check the logs in the terminal
- Look for errors in browser console (F12)
- Review the API responses in Network tab
- Open an issue on GitHub
- Contact support

---

**Happy Price Tracking! 🎯**
