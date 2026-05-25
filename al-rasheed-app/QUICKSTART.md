# Al Rasheed University App - QUICKSTART Guide

Get development running in **2 hours** with this step-by-step guide.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js >= 18.0.0 (`node --version`)
- [ ] npm >= 9.0.0 (`npm --version`)
- [ ] Docker & Docker Compose (`docker --version`)
- [ ] Git (`git --version`)
- [ ] Expo CLI (will be installed)
- [ ] Code editor (VS Code recommended)

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies (15 minutes)

```bash
cd /workspace/al-rasheed-app

# Install root dependencies
npm install

# Install mobile app dependencies
cd mobile-app
npm install

# Install backend dependencies
cd ../backend
npm install

# Install shared dependencies
cd ../shared
npm install
```

### Step 2: Start Infrastructure (5 minutes)

```bash
cd /workspace/al-rasheed-app

# Start PostgreSQL and Redis
docker-compose up -d postgres redis

# Verify containers are running
docker-compose ps

# Check database logs
docker-compose logs postgres
```

Expected output:
```
NAME                    STATUS
al-rasheed-postgres     Up (healthy)
al-rasheed-redis        Up (healthy)
```

### Step 3: Configure Environment (5 minutes)

```bash
cd /workspace/al-rasheed-app

# Copy environment template
cp .env.example .env

# Edit .env with your settings (optional for local dev)
# Default values work for local development
nano .env  # or use your preferred editor
```

**Important**: Update these if deploying to production:
- `JWT_SECRET` - Generate a strong random string
- `DB_PASSWORD` - Change from default
- `REDIS_PASSWORD` - Change from default

### Step 4: Initialize Database (10 minutes)

```bash
cd /workspace/al-rasheed-app/backend

# Run database migrations
npm run migration:run

# Seed initial data (optional)
npm run seed
```

### Step 5: Start Backend Server (5 minutes)

```bash
cd /workspace/al-rasheed-app/backend

# Start development server with hot reload
npm run start:dev
```

You should see:
```
🎓 Al Rasheed University API running on: http://localhost:3000
📚 API Documentation: http://localhost:3000/docs
```

Visit `http://localhost:3000/docs` to see the Swagger API documentation.

### Step 6: Start Mobile App (15 minutes)

```bash
cd /workspace/al-rasheed-app/mobile-app

# Create environment file
cat > .env << EOF
EXPO_PUBLIC_API_URL=http://localhost:3000/api/v1
EOF

# Start Expo development server
npm run dev
```

Scan the QR code with:
- **iOS**: Camera app or Expo Go
- **Android**: Expo Go app

Or press:
- `a` - Open on Android emulator
- `i` - Open on iOS simulator
- `w` - Open in web browser

### Step 7: Verify Everything Works (5 minutes)

**Test Backend:**
```bash
curl http://localhost:3000/api/v1/health
```

**Test Database Connection:**
```bash
docker-compose exec postgres psql -U alrasheed -d al_rasheed_university -c "SELECT COUNT(*) FROM users;"
```

**Test Mobile App:**
- Open the app on your device/emulator
- You should see the branded login screen with university colors
- Try registering a test account

## 🧪 Create Test User

Use the API to create a test student account:

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "universityId": "2024001",
    "email": "test.student@alrasheed.edu.sy",
    "password": "TestPassword123!",
    "firstName": "Ahmad",
    "lastName": "Al-Rasheed",
    "program": "Computer Science",
    "department": "Engineering",
    "enrollmentYear": 2024
  }'
```

## 🛠️ Development Workflow

### Daily Development

**Terminal 1 - Backend:**
```bash
cd /workspace/al-rasheed-app/backend
npm run start:dev
```

**Terminal 2 - Mobile:**
```bash
cd /workspace/al-rasheed-app/mobile-app
npm run dev
```

**Terminal 3 - Database (optional):**
```bash
docker-compose logs -f postgres
```

### Running Tests

```bash
# All tests
npm test

# Backend tests
cd backend && npm run test

# Mobile tests
cd mobile-app && npm run test

# E2E tests
cd backend && npm run test:e2e
```

### Code Quality

```bash
# Lint all code
npm run lint

# Type check
npm run typecheck

# Format code
npx prettier --write "src/**/*.{ts,tsx}"
```

## 📱 Testing on Real Devices

### iOS (requires Mac)
1. Install Xcode from App Store
2. Install Xcode command line tools: `xcode-select --install`
3. Run: `npm run ios`

### Android
1. Install Android Studio
2. Set up an Android emulator or connect a physical device
3. Enable USB debugging on device
4. Run: `npm run android`

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Docker Issues
```bash
# Restart Docker daemon
# macOS: Restart Docker Desktop
# Linux: sudo systemctl restart docker

# Clean up Docker
docker-compose down -v
docker-compose up -d
```

### Database Connection Failed
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# View logs
docker-compose logs postgres

# Restart container
docker-compose restart postgres
```

### Expo Issues
```bash
# Clear cache
npx expo start -c

# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📊 Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| API | http://localhost:3000 | - |
| API Docs | http://localhost:3000/docs | - |
| PostgreSQL | localhost:5432 | alrasheed / secure_password |
| Redis | localhost:6379 | secure_redis_password |
| Adminer (DB GUI) | http://localhost:8080 | - |

## 🎯 Next Steps

After setup, proceed with:

1. **Customize Branding**
   - Add university logo to `/mobile-app/src/assets/images/`
   - Update colors in `/mobile-app/src/constants/colors.ts`

2. **Implement Features**
   - Follow the roadmap in README.md
   - Start with MVP features (Auth, Dashboard, Courses)

3. **Configure Integrations**
   - Set up Firebase for push notifications
   - Configure email service (SMTP)
   - Connect to university SIS/LMS systems

4. **Prepare for Production**
   - Update environment variables
   - Set up CI/CD pipeline
   - Configure cloud hosting

## 📞 Getting Help

- Check the full documentation in `/docs/`
- Review API docs at http://localhost:3000/docs
- Inspect database with Adminer at http://localhost:8080

---

**Development Time Estimate**: 2 hours for complete setup
**Status**: Ready for feature development ✅
