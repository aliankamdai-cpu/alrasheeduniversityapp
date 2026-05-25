# Al Rasheed University Student App - Quick Start Guide

## 🚀 Begin Development Immediately

This guide provides the exact steps to start building the app today.

---

## Prerequisites

```bash
# Required Software
- Node.js 20 LTS (https://nodejs.org)
- npm or pnpm (pnpm recommended)
- Git
- Docker & Docker Compose
- Expo CLI (for mobile)
- iOS Simulator / Android Emulator (optional for testing)
```

---

## Step 1: Initialize Project Structure (15 minutes)

```bash
# Create monorepo root
mkdir al-rasheed-student-app
cd al-rasheed-student-app

# Initialize with pnpm workspaces
pnpm init

# Create workspace configuration
cat > pnpm-workspace.yaml << 'EOF'
packages:
  - 'apps/*'
  - 'packages/*'
  - 'services/*'
EOF

# Create directory structure
mkdir -p apps/mobile apps/web services/api packages/ui packages/config
```

---

## Step 2: Setup Mobile App with Expo (30 minutes)

```bash
cd apps/mobile

# Create Expo app with TypeScript template
npx create-expo-app@latest . --template expo-template-blank-typescript

# Install core dependencies
pnpm add \
  @react-navigation/native \
  @react-navigation/bottom-tabs \
  @react-navigation/stack \
  react-native-screens \
  react-native-safe-area-context \
  zustand \
  @tanstack/react-query \
  axios \
  @react-native-async-storage/async-storage \
  expo-secure-store \
  expo-local-authentication \
  expo-notifications \
  expo-device \
  i18next \
  react-i18next \
  nativewind \
  tailwindcss \
  @expo/vector-icons \
  react-native-gesture-handler \
  react-native-reanimated \
  watermelondb \
  @nozbe/watermelondb \
  react-native-mmkv \
  date-fns \
  zod \
  react-hook-form \
  @hookform/resolvers

# Install dev dependencies
pnpm add -D \
  typescript \
  @types/react \
  @types/node \
  tailwindcss \
  nativewind \
  eslint \
  prettier

# Initialize NativeWind (Tailwind for React Native)
npx tailwindcss init
```

### Configure Tailwind with University Colors

```bash
# Update tailwind.config.js
cat > tailwind.config.js << 'EOF'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A', // University Primary
        },
        secondary: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        accent: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDB4A2', // University Accent
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        background: '#FFFFFF',
        'background-secondary': '#F1F5F9',
        text: {
          primary: '#1E293B',
          secondary: '#64748B',
          tertiary: '#94A3B8',
        },
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui'],
        arabic: ['Tajawal', 'Noto Sans Arabic'],
      },
    },
  },
  plugins: [],
};
EOF
```

---

## Step 3: Create Theme Configuration (20 minutes)

```bash
# Create theme file
mkdir -p app/theme
cat > app/theme/colors.ts << 'EOF'
export const universityColors = {
  primary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
  },
  secondary: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9',
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
  },
  accent: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDB4A2',
    400: '#FB923C',
    500: '#F97316',
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
  },
  background: '#FFFFFF',
  backgroundSecondary: '#F1F5F9',
  text: {
    primary: '#1E293B',
    secondary: '#64748B',
    tertiary: '#94A3B8',
    inverse: '#FFFFFF',
  },
  status: {
    success: '#10B981',
    successLight: '#D1FAE5',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    error: '#EF4444',
    errorLight: '#FEE2E2',
    info: '#3B82F6',
    infoLight: '#DBEAFE',
  },
  border: '#E2E8F0',
  divider: '#CBD5E1',
};

export const darkColors = {
  background: '#0F172A',
  backgroundSecondary: '#1E293B',
  backgroundTertiary: '#334155',
  text: {
    primary: '#F1F5F9',
    secondary: '#94A3B8',
    tertiary: '#64748B',
  },
  border: '#334155',
  divider: '#475569',
};
EOF
```

---

## Step 4: Setup Backend API with NestJS (45 minutes)

```bash
cd ../../services/api

# Create NestJS project
npx @nestjs/cli new . --package-manager pnpm --strict

# Install core dependencies
pnpm add \
  @nestjs/common \
  @nestjs/core \
  @nestjs/platform-express \
  @nestjs/jwt \
  @nestjs/passport \
  @nestjs/typeorm \
  @nestjs/config \
  @nestjs/swagger \
  @nestjs/throttler \
  passport \
  passport-jwt \
  passport-local \
  bcrypt \
  class-validator \
  class-transformer \
  typeorm \
  pg \
  redis \
  ioredis \
  @nestjs/websockets \
  socket.io \
  bullmq \
  nodemailer \
  helmet \
  cors

# Install dev dependencies
pnpm add -D \
  @types/node \
  @types/passport-jwt \
  @types/passport-local \
  @types/bcrypt \
  @types/redis \
  eslint \
  prettier \
  jest \
  @nestjs/testing \
  supertest
```

### Create Auth Module

```bash
cd src
nest g module auth
nest g controller auth
nest g service auth

# Create JWT strategy
mkdir -p src/auth/strategies
cat > src/auth/strategies/jwt.strategy.ts << 'EOF'
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    return { 
      userId: payload.sub, 
      universityId: payload.universityId,
      role: payload.role 
    };
  }
}
EOF
```

---

## Step 5: Setup Database with Docker (15 minutes)

```bash
cd ../../

# Create docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: alrasheed-db
    environment:
      POSTGRES_USER: alrasheed
      POSTGRES_PASSWORD: secure_password_change_me
      POSTGRES_DB: alrasheed_university
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U alrasheed"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: alrasheed-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  minio:
    image: minio/minio
    container_name: alrasheed-storage
    environment:
      MINIO_ROOT_USER: alrasheed
      MINIO_ROOT_PASSWORD: secure_password_change_me
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - minio_data:/data
    command: server /data --console-address ":9001"

  keycloak:
    image: quay.io/keycloak/keycloak:23.0
    container_name: alrasheed-keycloak
    environment:
      KEYCLOAK_ADMIN: admin
      KEYCLOAK_ADMIN_PASSWORD: admin
    ports:
      - "8080:8080"
    command: start-dev

volumes:
  postgres_data:
  redis_data:
  minio_data:
EOF

# Start all services
docker-compose up -d
```

---

## Step 6: Create First Screen - Login (30 minutes)

```bash
cd apps/mobile/app

# Create login screen
mkdir -p \(auth\)
cat > '(auth)/login.tsx' << 'EOF'
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  
  const [universityId, setUniversityId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!universityId || !password) {
      Alert.alert('Error', 'Please enter both university ID and password');
      return;
    }

    setLoading(true);
    try {
      await login(universityId, password);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header with University Logo */}
      <View className="items-center pt-16 pb-8 bg-primary-900">
        <Image
          source={require('../../assets/images/university-logo.png')}
          className="w-32 h-32"
          resizeMode="contain"
        />
        <Text className="text-white text-2xl font-bold mt-4">
          Al Rasheed International Private University
        </Text>
        <Text className="text-primary-200 text-sm mt-2">
          for Science & Technology
        </Text>
      </View>

      {/* Login Form */}
      <View className="flex-1 px-6 pt-8">
        <Text className="text-text-primary text-2xl font-bold mb-2">
          Welcome Back
        </Text>
        <Text className="text-text-secondary mb-8">
          Sign in to access your student portal
        </Text>

        <TextInput
          className="bg-background-secondary rounded-lg px-4 py-3 mb-4 text-text-primary"
          placeholder="University ID"
          placeholderTextColor="#94A3B8"
          value={universityId}
          onChangeText={setUniversityId}
          keyboardType="numeric"
          autoCapitalize="none"
        />

        <TextInput
          className="bg-background-secondary rounded-lg px-4 py-3 mb-6 text-text-primary"
          placeholder="Password"
          placeholderTextColor="#94A3B8"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <TouchableOpacity
          className="bg-primary-900 rounded-lg py-4 items-center mb-4"
          onPress={handleLogin}
          disabled={loading}
        >
          <Text className="text-white text-lg font-semibold">
            {loading ? 'Signing In...' : 'Sign In'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <Text className="text-primary-600">Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View className="pb-8 items-center">
        <Text className="text-text-tertiary text-sm">
          Need help? Contact IT Support
        </Text>
      </View>
    </View>
  );
}
EOF
```

---

## Step 7: Run the App (5 minutes)

```bash
cd apps/mobile

# Start Metro bundler and Expo dev server
pnpm start

# Press 'i' for iOS simulator or 'a' for Android emulator
# Or scan QR code with Expo Go app on your phone
```

---

## 📋 Immediate Next Steps Checklist

### Week 1: Foundation
- [ ] Initialize monorepo structure
- [ ] Setup Expo mobile app with navigation
- [ ] Configure Tailwind with university colors
- [ ] Create basic UI components (Button, Card, Input)
- [ ] Setup NestJS backend with Docker
- [ ] Configure PostgreSQL and Redis
- [ ] Implement JWT authentication

### Week 2-3: Core Features
- [ ] Build login screen with biometric auth
- [ ] Create dashboard home screen
- [ ] Implement course listing and details
- [ ] Build announcements feed
- [ ] Setup push notifications
- [ ] Create offline storage with WatermelonDB

### Week 4-6: MVP Completion
- [ ] Grade viewing functionality
- [ ] Attendance tracking
- [ ] Exam schedule
- [ ] Financial fees overview
- [ ] Profile management
- [ ] Settings with language toggle (AR/EN)

### Month 2-3: Advanced Features
- [ ] Real-time chat/messaging
- [ ] Library integration
- [ ] Campus map
- [ ] Event calendar
- [ ] Document requests
- [ ] Payment gateway integration

---

## 🎨 Color Usage Quick Reference

| Element | Color | Hex Code | Usage |
|---------|-------|----------|-------|
| **Primary Buttons** | Primary 900 | `#1E3A8A` | Main CTAs, headers |
| **Secondary Buttons** | Secondary 500 | `#0EA5E9` | Secondary actions |
| **Accent/Badges** | Accent 300 | `#FDB4A2` | Notifications, highlights |
| **Background** | White | `#FFFFFF` | Main background |
| **Card Background** | Background Secondary | `#F1F5F9` | Cards, sections |
| **Primary Text** | Text Primary | `#1E293B` | Headings, body text |
| **Secondary Text** | Text Secondary | `#64748B` | Subtitles, captions |
| **Success** | Green | `#10B981` | Positive status |
| **Warning** | Amber | `#F59E0B` | Caution alerts |
| **Error** | Red | `#EF4444` | Errors, destructive |

---

## 📚 Documentation Files

Refer to these comprehensive guides in `/workspace/al-rasheed-university-app/`:

1. **BLUEPRINT_PART1.md** - Tech stack, architecture, database schema, color system
2. **BLUEPRINT_PART2.md** - Project structure, roadmap, code snippets, state management
3. **BLUEPRINT_PART3.md** - API documentation, security, testing, deployment, scalability

---

## 💡 Pro Tips

1. **Start Small**: Focus on MVP features first (Auth, Dashboard, Courses, Grades)
2. **Test Early**: Set up Jest tests from day one
3. **Use Expo**: Simplifies mobile development and deployment
4. **Leverage Existing Systems**: Integrate with university SIS/LMS via APIs
5. **Offline-First**: Design for intermittent connectivity from the start
6. **Accessibility**: Ensure WCAG 2.1 AA compliance throughout
7. **Security First**: Never store sensitive data without encryption
8. **Iterate Fast**: Release beta to student focus group early

---

## 🆘 Common Pitfalls to Avoid

❌ **Don't** build everything at once - prioritize MVP
❌ **Don't** ignore offline scenarios - students have spotty connectivity
❌ **Don't** hardcode API URLs - use environment variables
❌ **Don't** skip error handling - graceful degradation is key
❌ **Don't** forget RTL support - Arabic is essential
❌ **Don't** neglect performance - optimize images, lazy load
❌ **Don't** skip security audits - regular penetration testing
❌ **Don't** ignore analytics - track usage patterns

---

## ✅ You're Ready to Build!

Execute the commands above in sequence, and you'll have a working foundation within 2 hours. The complete blueprint provides everything needed for production deployment.

**Estimated Timeline:**
- **MVP**: 3 months (solo developer)
- **v1.0**: 6 months (small team of 3-4)
- **Full Feature Set**: 12 months

**Good luck building the future of student experience at Al Rasheed University! 🎓**
