# 🚀 Project Titan - Universal Price Intelligence Platform

**Complete, production-ready price tracking platform with AI-powered predictions and browser extension.**

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Browser Extension](#browser-extension)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Contributing](#contributing)

## 🎯 Overview

Project Titan is a comprehensive price intelligence platform that helps users track prices across digital products (SaaS, courses, domains, software) with AI-powered predictions and deal discovery.

### Key Capabilities

- ✅ **Universal Price Tracking**: Track any digital product or service
- ✅ **AI Price Predictions**: Machine learning-powered price forecasting
- ✅ **Fake Deal Detection**: Identify genuine discounts vs permanent "sales"
- ✅ **Real-time Alerts**: Get notified when prices drop
- ✅ **Browser Extension**: One-click tracking from any website
- ✅ **Advanced Analytics**: Visualize trends and patterns
- ✅ **Team Collaboration**: Share tracked items with your team
- ✅ **Subscription Management**: Track and manage recurring subscriptions

## ✨ Features

### Frontend (React + TypeScript)

- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS + shadcn/ui
- 📊 **Interactive Dashboard**: Real-time price tracking and analytics
- 📈 **Price Charts**: Historical price visualization with Recharts
- 🔔 **Notifications**: Toast notifications for important events
- 🔐 **Authentication**: Secure JWT-based auth with protected routes
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile

### Backend (Node.js + Express)

- 🔒 **Secure API**: JWT authentication with rate limiting
- 🗄️ **PostgreSQL Database**: Robust data storage with complex queries
- ⚡ **Redis Caching**: Fast data access and session management
- 🤖 **Price Scraping**: Multi-strategy scraping with Puppeteer
- 🧠 **AI Predictions**: Price forecasting and trend analysis
- 📧 **Email Notifications**: SendGrid integration for alerts
- 💳 **Payment Processing**: Stripe integration for subscriptions

### Browser Extension

- 🔌 **Chrome/Edge Compatible**: Manifest V3 extension
- 🎯 **One-Click Tracking**: Track prices from any product page
- 🔔 **Desktop Notifications**: Get alerted about price drops
- 🔄 **Auto-Sync**: Seamless sync with web dashboard

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Charts**: Recharts
- **State Management**: React Query
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 15+
- **Cache**: Redis 7+
- **Scraping**: Puppeteer + Cheerio
- **OCR**: Tesseract.js
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Email**: Nodemailer + SendGrid
- **Payments**: Stripe

### DevOps
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Monitoring**: Winston (logging)
- **Testing**: Jest (planned)

## 📁 Project Structure

```
project-titan/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   │   └── database.ts    # Database connection
│   │   ├── database/          # Database files
│   │   │   ├── schema.sql     # Database schema
│   │   │   └── seed.ts        # Seed data
│   │   ├── middleware/        # Express middleware
│   │   │   ├── auth.ts        # Authentication
│   │   │   └── rateLimiter.ts # Rate limiting
│   │   ├── models/            # Data models
│   │   │   ├── User.ts
│   │   │   └── TrackedItem.ts
│   │   ├── routes/            # API routes
│   │   │   ├── auth.ts
│   │   │   └── items.ts
│   │   ├── services/          # Business logic
│   │   │   ├── PriceScraper.ts
│   │   │   └── PricePredictor.ts
│   │   └── server.ts          # Main server file
│   ├── package.json
│   └── tsconfig.json
│
├── src/                        # Frontend application
│   ├── components/
│   │   ├── dashboard/         # Dashboard components
│   │   │   ├── AddItemDialog.tsx
│   │   │   ├── TrackedItemCard.tsx
│   │   │   ├── ItemDetailsDialog.tsx
│   │   │   ├── StatsCards.tsx
│   │   │   └── PriceChart.tsx
│   │   └── ui/                # shadcn/ui components
│   ├── contexts/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── lib/
│   │   └── api.ts             # API client
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Dashboard.tsx
│   ├── App.tsx
│   └── main.tsx
│
├── extension/                  # Browser extension
│   ├── manifest.json          # Extension manifest
│   ├── popup.html             # Extension popup
│   ├── popup.js               # Popup logic
│   ├── content.js             # Content script
│   ├── background.js          # Background worker
│   └── icons/                 # Extension icons
│
├── public/                     # Static assets
├── package.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL 15+
- Redis 7+
- Chrome/Edge browser (for extension)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd project-titan
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Set Up Database

```bash
# Create PostgreSQL database
createdb project_titan

# Run schema
psql project_titan < backend/src/database/schema.sql

# Seed initial data
cd backend
npm run seed
```

### 5. Set Up Redis

```bash
# Start Redis server
redis-server
```

## ⚙️ Configuration

### Frontend Environment Variables

Create `.env` in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Project Titan
VITE_APP_URL=http://localhost:5173
```

### Backend Environment Variables

Create `backend/.env`:

```env
# Server
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/project_titan
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Email (SendGrid)
SENDGRID_API_KEY=your-sendgrid-api-key
EMAIL_FROM=noreply@projecttitan.com

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Optional
OPENAI_API_KEY=your-openai-key
```

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Terminal 3 - Redis:**
```bash
redis-server
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/health

### Production Build

**Frontend:**
```bash
npm run build
npm run preview
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## 🔌 Browser Extension

### Installation

1. Open Chrome/Edge and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `extension` folder

### Usage

1. Navigate to any product page
2. Click the floating "Track Price" button
3. View tracked items in your dashboard
4. Get notifications when prices drop

## 📚 API Documentation

### Authentication

**Register**
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Doe"
}
```

**Login**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Get Current User**
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Tracked Items

**Get All Items**
```http
GET /api/items
Authorization: Bearer <token>
```

**Track New Item**
```http
POST /api/items
Authorization: Bearer <token>
Content-Type: application/json

{
  "url": "https://example.com/product",
  "alert_threshold": 49.99,
  "tracking_frequency": "daily"
}
```

**Get Item Details**
```http
GET /api/items/:id
Authorization: Bearer <token>
```

**Refresh Price**
```http
POST /api/items/:id/refresh
Authorization: Bearer <token>
```

**Get Price History**
```http
GET /api/items/:id/history?days=30
Authorization: Bearer <token>
```

**Get Price Prediction**
```http
GET /api/items/:id/prediction?days=7
Authorization: Bearer <token>
```

## 🗄️ Database Schema

### Core Tables

- **users**: User accounts and subscriptions
- **tracked_items**: Products being monitored
- **price_history**: Historical price data (time-series)
- **price_alerts**: Price drop notifications
- **price_predictions**: AI-generated predictions
- **deals**: Deal authenticity analysis
- **user_subscriptions**: User's active subscriptions
- **teams**: Team accounts
- **team_members**: Team membership
- **notifications**: User notifications

See `backend/src/database/schema.sql` for complete schema.

## 🚢 Deployment

### Docker Deployment

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d
```

### Manual Deployment

**Backend (Node.js):**
- Deploy to AWS ECS, Heroku, or DigitalOcean
- Set environment variables
- Run migrations
- Start server

**Frontend (Static):**
- Build: `npm run build`
- Deploy to Vercel, Netlify, or AWS S3 + CloudFront

**Database:**
- Use managed PostgreSQL (AWS RDS, DigitalOcean, Supabase)
- Use managed Redis (AWS ElastiCache, Redis Cloud)

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced ML models for better predictions
- [ ] Integration with more e-commerce platforms
- [ ] Subscription discovery via bank connections (Plaid)
- [ ] Team analytics and reporting
- [ ] API for third-party integrations
- [ ] Webhook support
- [ ] Multi-currency support
- [ ] Price comparison across retailers

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read CONTRIBUTING.md for guidelines.

## 📧 Support

For support, email support@projecttitan.com or open an issue on GitHub.

---

**Built with ❤️ by the Project Titan Team**
