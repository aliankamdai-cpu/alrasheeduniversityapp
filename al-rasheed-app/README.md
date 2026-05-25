# Al Rasheed University Student App

## 🎓 Project Overview

Cross-platform mobile application for **Al Rasheed International Private University for Science & Technology** that centralizes all essential academic and campus services.

### Target Users
- **Primary**: University students
- **Secondary**: Teachers, administrators, staff

### Platforms
- iOS & Android (React Native with Expo)
- Responsive web dashboard (future phase)

## 🎨 Brand Colors

```typescript
// University Brand Palette
const BRAND_COLORS = {
  primary: '#1E3A8A',      // Dark Navy Blue - headers, buttons, navigation
  secondary: '#3B82F6',    // Light Blue - accents, highlights
  accent: '#FDB4A2',       // Soft Peach - notifications, badges, CTAs
  background: '#FFFFFF',   // White
  surface: '#F1F5F9',      // Light blue-gray backgrounds
  text: {
    primary: '#1E293B',    // Dark blue-gray
    secondary: '#64748B',  // Lighter gray
  },
  status: {
    success: '#10B981',    // Green
    warning: '#F59E0B',    // Amber
    error: '#EF4444',      // Red
  }
};
```

## 📁 Project Structure

```
al-rasheed-app/
├── mobile-app/          # React Native mobile application
├── backend/             # NestJS API server
├── shared/              # Shared types, utilities, constants
├── docs/                # Documentation
├── docker-compose.yml   # Local development infrastructure
└── README.md            # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose
- Expo CLI (for mobile development)

### Installation

```bash
# Install all dependencies
npm install

# Start infrastructure (PostgreSQL, Redis)
npm run docker:up

# Start development servers
npm run dev
```

### Development Commands

```bash
# Mobile app
cd mobile-app
npm run dev        # Start Expo dev server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator

# Backend
cd backend
npm run start:dev  # Start NestJS with hot reload

# Shared types
cd shared
npm run build      # Build TypeScript
```

## 🏗️ Architecture

### Tech Stack

**Mobile App:**
- React Native with Expo
- Redux Toolkit for state management
- React Navigation for routing
- WatermelonDB for offline-first architecture
- Socket.io for real-time features

**Backend:**
- NestJS (Node.js framework)
- PostgreSQL (primary database)
- Redis (caching & sessions)
- TypeORM (ORM)
- JWT authentication
- Socket.io gateway

**Infrastructure:**
- Docker for containerization
- GitHub Actions for CI/CD
- AWS/GCP for cloud hosting

## 📋 Core Features

### MVP (Phase 1 - 3 months)
- [x] Authentication & Profile
- [ ] Dashboard & Personalization
- [ ] Course Management
- [ ] Announcements & News Feed
- [ ] Academic Records
- [ ] Attendance Tracking

### Phase 2 (Months 4-6)
- [ ] Examination & Assessment
- [ ] Financial Services
- [ ] Communication & Messaging
- [ ] Library Services
- [ ] Campus Life

### Phase 3 (Months 7-12)
- [ ] Career Services
- [ ] Health & Wellness
- [ ] Transportation
- [ ] AI-Powered Features
- [ ] Advanced Analytics

## 🔐 Security

- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Data encryption at rest and in transit
- FERPA/GDPR compliance
- Audit logging
- Rate limiting
- Input validation with Zod/ClassValidator

## 🌍 Internationalization

- Arabic (RTL) and English (LTR) support
- Dynamic language switching
- Localized date/time formats
- Culturally appropriate UI/UX

## 📱 Offline Support

- WatermelonDB for local data persistence
- Automatic sync when online
- Conflict resolution strategies
- Queue-based action retry

## 🧪 Testing

```bash
# Run all tests
npm test

# Mobile app tests
cd mobile-app && npm run test

# Backend tests
cd backend && npm run test

# E2E tests
cd backend && npm run test:e2e
```

## 📄 License

MIT License - Al Rasheed University Development Team

## 📞 Support

For issues or questions, contact the university IT department.
