# Production-Ready Monorepo: Turbo + Next.js 14 + NestJS 10

A production-ready monorepo foundation featuring Turbo, Next.js 14 frontend, NestJS 10 backend, PostgreSQL, Redis, and Stripe integration.

## 🏗️ Architecture

### Technology Stack

- **🐦 Monorepo Management**: [Turborepo](https://turbo.build/) for optimized builds and caching
- **🚀 Frontend**: Next.js 14 with App Router, React 18, TypeScript
- **⚡ Backend**: NestJS 10 with TypeScript, JWT authentication, Swagger docs
- **🗄️ Database**: PostgreSQL 15 with TypeORM
- **📦 Caching**: Redis for session management and caching
- **💳 Payments**: Stripe integration with webhooks
- **🎨 Styling**: Tailwind CSS with custom components
- **📊 State Management**: TanStack React Query
- **🐳 Containerization**: Docker & Docker Compose
- **🔧 Development**: TypeScript, ESLint, Prettier, Husky

### Project Structure

```
monorepo/
├── apps/
│   ├── frontend/          # Next.js 14 application
│   │   ├── src/
│   │   │   ├── app/       # App Router pages
│   │   │   ├── components/ # React components
│   │   │   └── lib/       # Utilities and API client
│   │   ├── public/        # Static assets
│   │   └── package.json
│   └── backend/           # NestJS application
│       ├── src/
│       │   ├── auth/      # Authentication module
│       │   ├── users/     # User management
│       │   ├── payments/  # Stripe integration
│       │   ├── health/    # Health check endpoints
│       │   └── database/  # Database configuration
│       ├── test/          # Test files
│       └── package.json
├── packages/
│   └── shared/            # Shared types and utilities
│       ├── src/
│       │   ├── types.ts   # TypeScript interfaces
│       │   └── utils.ts   # Common utilities
│       └── package.json
├── docker/
│   ├── postgres/          # Database initialization
│   └── backend/           # Backend Docker configs
├── .env.example           # Environment variables template
├── docker-compose.yml     # Local development services
├── turbo.json             # Turborepo configuration
├── package.json           # Root workspace configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **Docker**: Latest version
- **Stripe CLI**: For webhook testing

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd monorepo-turbo-next14-nest10

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
# At minimum, set JWT_SECRET and Stripe keys
nano .env
```

### 3. Start Infrastructure Services

```bash
# Start PostgreSQL and Redis
npm run docker:up

# Optional: Start Stripe CLI for webhook testing
npm run stripe:listen
```

### 4. Start Development Servers

```bash
# Start both frontend and backend in development mode
npm run dev

# Or start them separately:
# Backend only: npm run dev --filter=@monorepo/backend
# Frontend only: npm run dev --filter=@monorepo/frontend
```

### 5. Access Applications

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs
- **Health Check**: http://localhost:3001/api/health

## 📋 Available Scripts

### Root Level Scripts

```bash
# Development
npm run dev              # Start all apps in development mode
npm run build            # Build all apps
npm run lint             # Lint all apps
npm run format           # Format code with Prettier
npm run type-check       # Run TypeScript checks
npm run test             # Run all tests

# Database
npm run docker:up        # Start Docker services
npm run docker:down      # Stop Docker services
npm run docker:logs      # View Docker logs
npm run db:migrate       # Run database migrations
npm run db:seed          # Seed database

# Maintenance
npm run clean            # Clean all build artifacts
```

### App-Specific Scripts

```bash
# Backend
npm run dev --filter=@monorepo/backend    # Start backend in dev mode
npm run build --filter=@monorepo/backend  # Build backend
npm run test --filter=@monorepo/backend   # Test backend

# Frontend
npm run dev --filter=@monorepo/frontend   # Start frontend in dev mode
npm run build --filter=@monorepo/frontend # Build frontend
npm run lint --filter=@monorepo/frontend  # Lint frontend
```

## 🔧 Configuration

### Environment Variables

Key environment variables you need to configure:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/monorepo_db
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=user
POSTGRES_PASSWORD=password
POSTGRES_DB=monorepo_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# URLs
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:3001
```

### Docker Services

The `docker-compose.yml` includes:

- **PostgreSQL 15**: Main database on port 5432
- **Redis 7**: Caching layer on port 6379
- **Stripe CLI**: Webhook testing (optional, with `--profile stripe`)

## 🔐 Authentication

### Demo Credentials

- **Email**: user@example.com
- **Password**: password123

### JWT Implementation

- **Login**: `POST /api/auth/login`
- **Register**: `POST /api/auth/register`
- **Protected Routes**: Include `Authorization: Bearer <token>` header

## 📊 API Documentation

### Health Check

```bash
curl http://localhost:3001/api/health
```

### User Management

```bash
# Get all users
curl http://localhost:3001/api/users

# Get user by ID
curl http://localhost:3001/api/users/1

# Create user (requires authentication)
curl -X POST http://localhost:3001/api/users \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Payments (Stripe)

```bash
# Create payment intent
curl -X POST http://localhost:3001/api/payments/create-intent \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "usd"}'
```

## 🧪 Testing

### Backend Testing

```bash
# Run unit tests
npm run test --filter=@monorepo/backend

# Run tests with coverage
npm run test:cov --filter=@monorepo/backend

# Run e2e tests
npm run test:e2e --filter=@monorepo/backend
```

### Frontend Testing

```bash
# Run tests
npm run test --filter=@monorepo/frontend
```

## 🚢 Deployment

### Docker Deployment

```bash
# Build and start all services
docker-compose --profile full up -d

# Build specific services
docker-compose build backend frontend
```

### Production Considerations

1. **Environment Variables**: Set production values for all secrets
2. **Database**: Use managed PostgreSQL (AWS RDS, Google Cloud SQL, etc.)
3. **Redis**: Use managed Redis (AWS ElastiCache, Redis Cloud, etc.)
4. **SSL/TLS**: Configure HTTPS for both frontend and backend
5. **Rate Limiting**: Already implemented with `@nestjs/throttler`
6. **CORS**: Configured for specific origins in production
7. **Logging**: Structured logging with Winston or similar

## 🔍 Monitoring & Observability

### Health Checks

- **Backend Health**: `GET /api/health`
- **Database Status**: Included in health check response
- **Redis Status**: Included in health check response

### Logging

- **Development**: Console logging with request/response details
- **Production**: Structured JSON logs for aggregation

## 🤝 Contributing

### Development Workflow

1. **Install Dependencies**: `npm install`
2. **Start Services**: `npm run docker:up`
3. **Create Feature Branch**: `git checkout -b feature/new-feature`
4. **Develop**: Make changes with proper TypeScript typing
5. **Test**: Run `npm run test` and `npm run lint`
6. **Commit**: Use conventional commit messages
7. **Push**: Create pull request for review

### Code Standards

- **TypeScript**: Strict mode enabled across all packages
- **ESLint**: Configured with recommended rules
- **Prettier**: Code formatting with consistent style
- **Husky**: Pre-commit hooks for quality checks

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on port 3000 or 3001
   lsof -ti:3000 | xargs kill -9
   lsof -ti:3001 | xargs kill -9
   ```

2. **Docker Issues**
   ```bash
   # Restart Docker services
   npm run docker:down
   npm run docker:up
   ```

3. **Database Connection**
   ```bash
   # Check PostgreSQL is running
   docker-compose logs postgres
   ```

4. **Module Resolution**
   ```bash
   # Rebuild shared packages
   npm run build --filter=@monorepo/shared
   ```

### Getting Help

- **Documentation**: Check API docs at `/api/docs`
- **Health Status**: Monitor `/api/health` endpoint
- **Logs**: Check Docker logs for detailed error information

---

## 🌟 Features

✅ **Production-Ready**: Optimized builds, error handling, validation
✅ **Type Safety**: Full TypeScript coverage across frontend and backend
✅ **Developer Experience**: Hot reload, API proxying, comprehensive documentation
✅ **Security**: JWT authentication, rate limiting, input validation
✅ **Performance**: React Query caching, Redis caching, optimized Docker images
✅ **Monitoring**: Health checks, structured logging, error tracking ready
✅ **Testing**: Jest setup for both frontend and backend
✅ **CI/CD Ready**: Pre-configured scripts and Docker support

Built with ❤️ using modern web technologies and best practices.
