# Al Rasheed International Private University for Science & Technology
# Student Mobile App - Complete Production Blueprint

## Executive Summary

This document provides a comprehensive, production-ready blueprint for building a cross-platform university student app that centralizes all essential academic and campus services for **Al Rasheed International Private University for Science & Technology**.

---

## 1. Recommended Tech Stack

### Frontend (Mobile & Web)

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Mobile Framework** | React Native (with Expo) | Cross-platform (iOS/Android), hot reload, large ecosystem, cost-effective for small teams |
| **Web Dashboard** | Next.js 14 (React) | SSR/SSG, excellent SEO, API routes, TypeScript support |
| **UI Component Library** | NativeBase + Tamagui | Custom theming, accessibility, responsive design, supports brand colors |
| **State Management** | Zustand + TanStack Query | Lightweight, devtools, server-state caching, optimistic updates |
| **Navigation** | React Navigation v6 | Industry standard, deep linking, gesture support |
| **Forms** | React Hook Form + Zod | Performance, validation, type safety |
| **Animations** | React Native Reanimated | 60fps animations, gesture handling |
| **Charts** | Victory Native / Recharts | Brand color customization, interactive |
| **Maps** | react-native-maps + Mapbox | Campus navigation, custom styling |
| **Offline Storage** | WatermelonDB + AsyncStorage | Reactive, offline-first, sync capabilities |
| **Internationalization** | i18next + react-i18next | RTL/LTR support, Arabic & English |

### Backend

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Runtime** | Node.js 20 LTS | Performance, ecosystem, TypeScript support |
| **Framework** | NestJS | Modular, scalable, dependency injection, built-in validation |
| **API Style** | REST + GraphQL (hybrid) | REST for CRUD, GraphQL for complex queries |
| **Authentication** | Keycloak (OAuth2/OIDC/SAML) | Enterprise SSO, MFA, RBAC, LDAP integration |
| **Database** | PostgreSQL 15 | ACID compliance, JSONB, full-text search, geospatial |
| **Cache** | Redis 7 | Sessions, rate limiting, real-time pub/sub |
| **Search** | Meilisearch | Fast, typo-tolerant, Arabic language support |
| **Message Queue** | BullMQ (Redis-based) | Job processing, notifications, scheduled tasks |
| **File Storage** | MinIO (S3-compatible) | Self-hosted, cost-effective, scalable |
| **Real-time** | Socket.io + WebSocket | Bi-directional communication, rooms, acknowledgments |
| **API Documentation** | OpenAPI/Swagger + GraphQL Playground | Auto-generated docs, testing interface |

### DevOps & Infrastructure

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Cloud Provider** | AWS (or self-hosted) | Scalability, global CDN, compliance |
| **Containerization** | Docker + Docker Compose | Consistency, portability |
| **Orchestration** | Kubernetes (EKS) | Auto-scaling, high availability |
| **CI/CD** | GitHub Actions | Free tier, easy integration, multi-platform builds |
| **Monitoring** | Prometheus + Grafana | Metrics, alerting, dashboards |
| **Logging** | ELK Stack (Elasticsearch, Logstash, Kibana) | Centralized logging, search |
| **APM** | Sentry | Error tracking, performance monitoring |
| **Push Notifications** | Firebase Cloud Messaging (FCM) + APNs | Cross-platform, reliable delivery |
| **CDN** | CloudFront | Global content delivery, caching |

### Cost Estimates (Monthly)

| Service | Estimated Cost (USD) | Notes |
|---------|---------------------|-------|
| AWS EC2 (t3.medium x2) | $60 | Backend servers |
| AWS RDS (PostgreSQL db.t3.small) | $50 | Managed database |
| AWS ElastiCache (Redis cache.t3.micro) | $15 | Caching layer |
| AWS S3 + CloudFront | $20-50 | File storage & CDN |
| Firebase (Spark Plan) | Free | Push notifications (up to limits) |
| Sentry (Team Plan) | $26 | Error tracking |
| Domain & SSL | $15/year | University domain |
| **Total (Self-hosted)** | **~$150-200/month** | Can be reduced with on-premise hosting |

---

## 2. High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐      │
│  │   iOS App        │    │   Android App    │    │   Web Dashboard  │      │
│  │   (React Native) │    │   (React Native) │    │   (Next.js)      │      │
│  └────────┬─────────┘    └────────┬─────────┘    └────────┬─────────┘      │
│           │                       │                       │                 │
│           └───────────────────────┼───────────────────────┘                 │
│                                   │                                         │
│                    ┌──────────────▼──────────────┐                         │
│                    │      API Gateway            │                         │
│                    │   (Kong / AWS API Gateway)  │                         │
│                    │   - Rate Limiting           │                         │
│                    │   - Authentication          │                         │
│                    │   - Request Routing         │                         │
│                    └──────────────┬──────────────┘                         │
│                                   │                                         │
└───────────────────────────────────┼─────────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼─────────────────────────────────────────┐
│                        APPLICATION LAYER                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────┐       │
│  │              NestJS Backend Services (Microservices)             │       │
│  ├──────────────────────────────────────────────────────────────────┤       │
│  │                                                                  │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │       │
│  │  │   Auth       │  │   Academic   │  │  Financial   │          │       │
│  │  │   Service    │  │   Service    │  │  Service     │          │       │
│  │  └──────────────┘  └──────────────┘  └──────────────┘          │       │
│  │                                                                  │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │       │
│  │  │ Notification │  │  Messaging   │  │   Campus     │          │       │
│  │  │   Service    │  │   Service    │  │   Service    │          │       │
│  │  └──────────────┘  └──────────────┘  └──────────────┘          │       │
│  │                                                                  │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │       │
│  │  │   Library    │  │   Career     │  │   Health     │          │       │
│  │  │   Service    │  │   Service    │  │   Service    │          │       │
│  │  └──────────────┘  └──────────────┘  └──────────────┘          │       │
│  │                                                                  │       │
│  └──────────────────────────────────────────────────────────────────┘       │
│                                   │                                         │
│                    ┌──────────────▼──────────────┐                         │
│                    │      Socket.io Server       │                         │
│                    │   - Real-time Updates       │                         │
│                    │   - Chat & Messaging        │                         │
│                    │   - Live Notifications      │                         │
│                    └──────────────┬──────────────┘                         │
│                                   │                                         │
└───────────────────────────────────┼─────────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼─────────────────────────────────────────┐
│                          DATA LAYER                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  PostgreSQL  │  │    Redis     │  │   MinIO/S3   │  │ Meilisearch  │   │
│  │  (Primary DB)│  │   (Cache)    │  │  (Files)     │  │   (Search)   │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │   Keycloak   │  │   BullMQ     │  │  Prometheus  │                      │
│  │   (Auth)     │  │   (Queue)    │  │  + Grafana   │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼─────────────────────────────────────────┐
│                     EXTERNAL INTEGRATIONS                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  SIS System  │  │    LMS       │  │   Library    │  │  Payment     │   │
│  │  (Banner/    │  │  (Moodle/    │  │   System     │  │   Gateway    │   │
│  │   PeopleSoft)│  │   Canvas)    │  │              │  │  (Stripe/    │   │
│  │              │  │              │  │              │  │   Local)     │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  Email/SMS   │  │   FCM/APNs   │  │  Video Conf  │  │   Maps API   │   │
│  │  (SendGrid)  │  │(Push Notif.) │  │  (Zoom API)  │  │  (Mapbox)    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Data Flow Description

1. **Client Request Flow:**
   - Mobile/Web app sends HTTPS request → API Gateway
   - Gateway validates JWT token, applies rate limiting
   - Request routed to appropriate microservice
   - Service processes request, queries database/cache
   - Response returned through gateway to client

2. **Real-time Update Flow:**
   - Backend service publishes event to Redis pub/sub
   - Socket.io server receives event, broadcasts to connected clients
   - Clients update UI in real-time (notifications, chat, attendance)

3. **Offline Sync Flow:**
   - App detects network status via NetInfo
   - Offline: Operations stored in WatermelonDB local database
   - Online: Sync engine pushes pending changes to backend
   - Conflict resolution using timestamp-based strategy

4. **Authentication Flow:**
   - User enters credentials → Keycloak OAuth2 flow
   - MFA verification (if enabled)
   - JWT access token + refresh token issued
   - Token stored securely (Keychain/Keystore)
   - Biometric authentication for subsequent logins

---

## 3. Color System & Design Tokens

### University Brand Colors

```css
/* design-tokens.css */
:root {
  /* Primary Colors - Extracted from University Logo */
  --color-primary-50: #EFF6FF;
  --color-primary-100: #DBEAFE;
  --color-primary-200: #BFDBFE;
  --color-primary-300: #93C5FD;
  --color-primary-400: #60A5FA;
  --color-primary-500: #3B82F6;
  --color-primary-600: #2563EB;
  --color-primary-700: #1D4ED8;
  --color-primary-800: #1E40AF;
  --color-primary-900: #1E3A8A;  /* PRIMARY: Dark Navy Blue */
  
  /* Secondary Colors - Light Blue */
  --color-secondary-50: #F0F9FF;
  --color-secondary-100: #E0F2FE;
  --color-secondary-200: #BAE6FD;
  --color-secondary-300: #7DD3FC;
  --color-secondary-400: #38BDF8;
  --color-secondary-500: #0EA5E9;
  --color-secondary-600: #0284C7;
  --color-secondary-700: #0369A1;
  --color-secondary-800: #075985;
  --color-secondary-900: #0C4A6E;
  
  /* Accent Colors - Soft Pink/Peach */
  --color-accent-50: #FFF7ED;
  --color-accent-100: #FFEDD5;
  --color-accent-200: #FED7AA;
  --color-accent-300: #FDB4A2;  /* ACCENT: Soft Pink/Peach */
  --color-accent-400: #FB923C;
  --color-accent-500: #F97316;
  --color-accent-600: #EA580C;
  --color-accent-700: #C2410C;
  --color-accent-800: #9A3412;
  --color-accent-900: #7C2D12;
  
  /* Neutral Colors */
  --color-background: #FFFFFF;
  --color-background-secondary: #F1F5F9;  /* Light Blue-Gray */
  --color-background-tertiary: #E2E8F0;
  
  /* Text Colors */
  --color-text-primary: #1E293B;  /* Dark Blue-Gray */
  --color-text-secondary: #64748B;  /* Lighter Gray */
  --color-text-tertiary: #94A3B8;
  --color-text-inverse: #FFFFFF;
  
  /* Status Colors */
  --color-success: #10B981;
  --color-success-light: #D1FAE5;
  --color-warning: #F59E0B;
  --color-warning-light: #FEF3C7;
  --color-error: #EF4444;
  --color-error-light: #FEE2E2;
  --color-info: #3B82F6;
  --color-info-light: #DBEAFE;
  
  /* Border & Divider */
  --color-border: #E2E8F0;
  --color-divider: #CBD5E1;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  
  /* Spacing Scale */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-10: 40px;
  --spacing-12: 48px;
  --spacing-16: 64px;
  
  /* Typography */
  --font-family-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-arabic: 'Tajawal', 'Noto Sans Arabic', sans-serif;
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;
  --font-size-3xl: 30px;
  --font-size-4xl: 36px;
  
  /* Z-Index Scale */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
}

/* Dark Mode Variables */
[data-theme='dark'] {
  --color-background: #0F172A;
  --color-background-secondary: #1E293B;
  --color-background-tertiary: #334155;
  --color-text-primary: #F1F5F9;
  --color-text-secondary: #94A3B8;
  --color-text-tertiary: #64748B;
  --color-border: #334155;
  --color-divider: #475569;
}

/* RTL Support */
[dir='rtl'] {
  --font-family-primary: var(--font-family-arabic);
}

[dir='ltr'] {
  --font-family-primary: var(--font-family-sans);
}
```

### React Native Theme Configuration

```typescript
// theme/index.ts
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
    900: '#1E3A8A', // PRIMARY: Dark Navy Blue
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
    300: '#FDB4A2', // ACCENT: Soft Pink/Peach
    400: '#FB923C',
    500: '#F97316',
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
  },
  background: {
    primary: '#FFFFFF',
    secondary: '#F1F5F9',
    tertiary: '#E2E8F0',
  },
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

export const darkUniversityColors = {
  background: {
    primary: '#0F172A',
    secondary: '#1E293B',
    tertiary: '#334155',
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#94A3B8',
    tertiary: '#64748B',
  },
  border: '#334155',
  divider: '#475569',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
};

export const typography = {
  fontFamily: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    arabic: 'Tajawal_400Regular',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const theme = {
  colors: universityColors,
  darkColors: darkUniversityColors,
  spacing,
  borderRadius,
  shadows,
  typography,
};

export type Theme = typeof theme;
```

### Usage Example in Components

```typescript
// components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onPress,
  disabled = false,
}) => {
  const buttonStyles = [
    styles.button,
    styles[variant],
    styles[`button${size.toUpperCase()}`],
    disabled && styles.disabled,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`text${size.toUpperCase()}`],
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={textStyles}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: theme.colors.primary[900],
  },
  secondary: {
    backgroundColor: theme.colors.secondary[500],
  },
  accent: {
    backgroundColor: theme.colors.accent[300],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary[900],
  },
  buttonSM: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  buttonMD: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing['3xl'],
  },
  buttonLG: {
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing['4xl'],
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
  primaryText: {
    color: theme.colors.text.inverse,
  },
  secondaryText: {
    color: theme.colors.text.inverse,
  },
  accentText: {
    color: theme.colors.text.primary,
  },
  outlineText: {
    color: theme.colors.primary[900],
  },
  textSM: {
    fontSize: theme.typography.fontSize.sm,
  },
  textMD: {
    fontSize: theme.typography.fontSize.base,
  },
  textLG: {
    fontSize: theme.typography.fontSize.lg,
  },
});
```

---

## 4. Core Database Schema

```sql
-- Database Schema for Al Rasheed University Student App
-- PostgreSQL 15+

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & AUTHENTICATION
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    university_id VARCHAR(20) UNIQUE NOT NULL, -- Student/Staff ID
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255), -- Nullable for SSO users
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    full_name VARCHAR(200) GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
    avatar_url TEXT,
    phone VARCHAR(20),
    date_of_birth DATE,
    gender VARCHAR(20),
    nationality VARCHAR(100),
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'teacher', 'admin', 'staff')),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended', 'graduated')),
    email_verified BOOLEAN DEFAULT FALSE,
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(255),
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_university_id ON users(university_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    program_id UUID,
    enrollment_year INTEGER,
    current_semester INTEGER,
    expected_graduation DATE,
    academic_level VARCHAR(50), -- Freshman, Sophomore, etc.
    gpa DECIMAL(4,2),
    total_credits INTEGER DEFAULT 0,
    completed_credits INTEGER DEFAULT 0,
    academic_standing VARCHAR(50), -- Good Standing, Probation, etc.
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relation VARCHAR(100),
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    bio TEXT,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    device_info JSONB,
    ip_address INET,
    revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token);

-- ============================================
-- ACADEMIC STRUCTURE
-- ============================================

CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    description TEXT,
    head_id UUID REFERENCES users(id),
    contact_email VARCHAR(255),
    contact_phone VARCHAR(20),
    location VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE programs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES departments(id),
    code VARCHAR(20) UNIQUE NOT NULL,
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    degree_type VARCHAR(50) CHECK (degree_type IN ('bachelor', 'master', 'phd', 'diploma')),
    duration_years INTEGER,
    total_credits_required INTEGER,
    language VARCHAR(50) DEFAULT 'English',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL, -- e.g., "CS101"
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    credits INTEGER NOT NULL,
    lecture_hours INTEGER DEFAULT 0,
    lab_hours INTEGER DEFAULT 0,
    prerequisite_courses UUID[] DEFAULT '{}',
    corequisite_courses UUID[] DEFAULT '{}',
    department_id UUID REFERENCES departments(id),
    level INTEGER CHECK (level BETWEEN 1 AND 5), -- 100, 200, 300, 400, 500 level
    is_elective BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_courses_code ON courses(code);
CREATE INDEX idx_courses_department ON courses(department_id);
CREATE INDEX idx_courses_level ON courses(level);

CREATE TABLE semesters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL, -- e.g., "2024-FALL"
    name_en VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    registration_start DATE,
    registration_end DATE,
    add_drop_deadline DATE,
    withdrawal_deadline DATE,
    is_current BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE course_offerings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id),
    semester_id UUID REFERENCES semesters(id),
    section_number VARCHAR(10) NOT NULL,
    instructor_id UUID REFERENCES users(id),
    co_instructors UUID[] DEFAULT '{}',
    max_capacity INTEGER NOT NULL,
    enrolled_count INTEGER DEFAULT 0,
    waitlist_count INTEGER DEFAULT 0,
    classroom VARCHAR(100),
    building VARCHAR(100),
    schedule JSONB, -- [{day: "MON", start_time: "09:00", end_time: "10:30"}]
    meeting_pattern VARCHAR(50), -- "Lecture", "Lab", "Tutorial"
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled', 'waitlist')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(course_id, semester_id, section_number)
);

CREATE INDEX idx_course_offerings_semester ON course_offerings(semester_id);
CREATE INDEX idx_course_offerings_instructor ON course_offerings(instructor_id);
CREATE INDEX idx_course_offerings_status ON course_offerings(status);

-- ============================================
-- STUDENT ENROLLMENTS
-- ============================================

CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    offering_id UUID REFERENCES course_offerings(id),
    semester_id UUID REFERENCES semesters(id),
    status VARCHAR(20) DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'waitlisted', 'dropped', 'withdrawn', 'completed', 'failed')),
    enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    drop_date TIMESTAMP WITH TIME ZONE,
    final_grade VARCHAR(5), -- A, A-, B+, etc.
    grade_points DECIMAL(4,2),
    attempt_number INTEGER DEFAULT 1,
    is_repeat BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, offering_id)
);

CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_offering ON enrollments(offering_id);
CREATE INDEX idx_enrollments_semester ON enrollments(semester_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);

CREATE TABLE waitlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    offering_id UUID REFERENCES course_offerings(id),
    position INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'waiting' CHECK (status IN ('waiting', 'offered', 'enrolled', 'expired', 'cancelled')),
    offered_at TIMESTAMP WITH TIME ZONE,
    expires_at TIMESTAMP WITH TIME ZONE,
    enrolled_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, offering_id)
);

-- ============================================
-- ATTENDANCE
-- ============================================

CREATE TABLE attendance_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    offering_id UUID REFERENCES course_offerings(id),
    date DATE NOT NULL,
    start_time TIME WITH TIME ZONE,
    end_time TIME WITH TIME ZONE,
    qr_code VARCHAR(255),
    qr_expires_at TIMESTAMP WITH TIME ZONE,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'active', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES attendance_sessions(id),
    student_id UUID REFERENCES users(id),
    status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
    check_in_time TIMESTAMP WITH TIME ZONE,
    check_out_time TIMESTAMP WITH TIME ZONE,
    justification TEXT,
    justified_by UUID REFERENCES users(id),
    justified_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(session_id, student_id)
);

CREATE INDEX idx_attendance_session ON attendance_records(session_id);
CREATE INDEX idx_attendance_student ON attendance_records(student_id);

-- ============================================
-- GRADES & ASSESSMENTS
-- ============================================

CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    offering_id UUID REFERENCES course_offerings(id),
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    type VARCHAR(50) CHECK (type IN ('assignment', 'quiz', 'midterm', 'final', 'project', 'lab', 'participation')),
    weight_percentage DECIMAL(5,2) NOT NULL,
    max_score DECIMAL(6,2) NOT NULL,
    due_date TIMESTAMP WITH TIME ZONE,
    description TEXT,
    rubric JSONB,
    allow_late_submission BOOLEAN DEFAULT FALSE,
    late_penalty_percentage DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_id UUID REFERENCES assessments(id),
    student_id UUID REFERENCES users(id),
    submission_text TEXT,
    files JSONB DEFAULT '[]', -- [{name, url, size, uploaded_at}]
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_late BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('draft', 'submitted', 'graded', 'returned')),
    score DECIMAL(6,2),
    feedback TEXT,
    graded_by UUID REFERENCES users(id),
    graded_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(assessment_id, student_id)
);

CREATE INDEX idx_submissions_assessment ON submissions(assessment_id);
CREATE INDEX idx_submissions_student ON submissions(student_id);

-- ============================================
-- ANNOUNCEMENTS & NEWS
-- ============================================

CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_en VARCHAR(255) NOT NULL,
    title_ar VARCHAR(255) NOT NULL,
    content_en TEXT NOT NULL,
    content_ar TEXT NOT NULL,
    category VARCHAR(50) CHECK (category IN ('course', 'department', 'program', 'university', 'urgent', 'event')),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    author_id UUID REFERENCES users(id),
    target_audience JSONB, -- {programs: [], departments: [], years: [], courses: []}
    attachments JSONB DEFAULT '[]',
    publish_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE,
    is_published BOOLEAN DEFAULT FALSE,
    view_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE announcement_reads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    announcement_id UUID REFERENCES announcements(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    read_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_bookmarked BOOLEAN DEFAULT FALSE,
    UNIQUE(announcement_id, user_id)
);

-- ============================================
-- MESSAGING & COMMUNICATION
-- ============================================

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(20) CHECK (type IN ('direct', 'group', 'course')),
    name VARCHAR(255),
    course_offering_id UUID REFERENCES course_offerings(id),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conversation_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    left_at TIMESTAMP WITH TIME ZONE,
    last_read_at TIMESTAMP WITH TIME ZONE,
    is_muted BOOLEAN DEFAULT FALSE,
    UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id),
    content TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'file', 'system')),
    attachments JSONB DEFAULT '[]',
    reply_to_id UUID REFERENCES messages(id),
    is_edited BOOLEAN DEFAULT FALSE,
    is_deleted BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    edited_at TIMESTAMP WITH TIME ZONE,
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_sent_at ON messages(sent_at);

-- ============================================
-- FINANCIAL SERVICES
-- ============================================

CREATE TABLE student_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID UNIQUE REFERENCES users(id),
    account_balance DECIMAL(12,2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_plan_id UUID,
    last_payment_date TIMESTAMP WITH TIME ZONE,
    next_due_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    paid_amount DECIMAL(12,2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    type VARCHAR(50) CHECK (type IN ('tuition', 'fees', 'housing', 'library', 'other')),
    semester_id UUID REFERENCES semesters(id),
    due_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'partial', 'overdue', 'waived', 'cancelled')),
    line_items JSONB NOT NULL, -- [{description, amount, quantity}]
    pdf_url TEXT,
    paid_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_id UUID REFERENCES invoices(id),
    student_id UUID REFERENCES users(id),
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_method VARCHAR(50) CHECK (payment_method IN ('credit_card', 'debit_card', 'bank_transfer', 'cash', 'scholarship', 'sponsor')),
    transaction_id VARCHAR(255),
    payment_gateway VARCHAR(50),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded', 'cancelled')),
    receipt_url TEXT,
    notes TEXT,
    paid_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scholarships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_en VARCHAR(255) NOT NULL,
    name_ar VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    amount DECIMAL(12,2),
    percentage DECIMAL(5,2),
    type VARCHAR(50) CHECK (type IN ('merit', 'need', 'athletic', 'research', 'other')),
    eligibility_criteria JSONB,
    application_deadline DATE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scholarship_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scholarship_id UUID REFERENCES scholarships(id),
    student_id UUID REFERENCES users(id),
    status VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'approved', 'rejected', 'withdrawn')),
    application_data JSONB,
    review_notes TEXT,
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(scholarship_id, student_id)
);

-- ============================================
-- LIBRARY SYSTEM
-- ============================================

CREATE TABLE library_books (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    isbn VARCHAR(20),
    title_en VARCHAR(500) NOT NULL,
    title_ar VARCHAR(500) NOT NULL,
    authors JSONB, -- [{name, role}]
    publisher VARCHAR(255),
    publication_year INTEGER,
    edition VARCHAR(50),
    category VARCHAR(100),
    subject_tags TEXT[],
    description_en TEXT,
    description_ar TEXT,
    cover_image_url TEXT,
    total_copies INTEGER DEFAULT 1,
    available_copies INTEGER DEFAULT 1,
    location VARCHAR(100),
    shelf_number VARCHAR(50),
    is_digital BOOLEAN DEFAULT FALSE,
    digital_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_library_books_title ON library_books USING gin(to_tsvector('english', title_en));
CREATE INDEX idx_library_books_subject ON library_books USING gin(subject_tags);

CREATE TABLE book_reservations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    book_id UUID REFERENCES library_books(id),
    student_id UUID REFERENCES users(id),
    status VARCHAR(20) DEFAULT 'reserved' CHECK (status IN ('reserved', 'borrowed', 'returned', 'overdue', 'lost')),
    reserved_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    due_date DATE NOT NULL,
    returned_at TIMESTAMP WITH TIME ZONE,
    renewal_count INTEGER DEFAULT 0,
    fine_amount DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE study_room_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id UUID NOT NULL,
    room_number VARCHAR(20) NOT NULL,
    student_id UUID REFERENCES users(id),
    group_members UUID[] DEFAULT '{}',
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    purpose TEXT,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- EVENTS & CAMPUS LIFE
-- ============================================

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_en VARCHAR(255) NOT NULL,
    title_ar VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    category VARCHAR(50) CHECK (category IN ('academic', 'sports', 'cultural', 'social', 'career', 'workshop', 'other')),
    organizer_id UUID REFERENCES users(id),
    department_id UUID REFERENCES departments(id),
    location VARCHAR(255),
    building VARCHAR(100),
    room VARCHAR(50),
    start_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
    end_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
    max_capacity INTEGER,
    registered_count INTEGER DEFAULT 0,
    registration_deadline TIMESTAMP WITH TIME ZONE,
    cover_image_url TEXT,
    attachments JSONB DEFAULT '[]',
    is_rsvp_required BOOLEAN DEFAULT FALSE,
    is_recurring BOOLEAN DEFAULT FALSE,
    recurrence_pattern JSONB,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('draft', 'published', 'cancelled', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE event_registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    student_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered', 'attended', 'cancelled', 'waitlisted', 'no_show')),
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    attended_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    notes TEXT,
    UNIQUE(event_id, student_id)
);

CREATE TABLE clubs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    category VARCHAR(50),
    advisor_id UUID REFERENCES users(id),
    president_id UUID REFERENCES users(id),
    logo_url TEXT,
    cover_image_url TEXT,
    meeting_schedule JSONB,
    contact_email VARCHAR(255),
    social_links JSONB,
    member_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE club_memberships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
    student_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('president', 'vice_president', 'secretary', 'treasurer', 'member')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    left_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE(club_id, student_id)
);

-- ============================================
-- SUPPORT TICKETS
-- ============================================

CREATE TABLE ticket_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_en VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES ticket_categories(id),
    sla_hours INTEGER,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    student_id UUID REFERENCES users(id),
    category_id UUID REFERENCES ticket_categories(id),
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'pending_student', 'resolved', 'closed')),
    assigned_to UUID REFERENCES users(id),
    attachments JSONB DEFAULT '[]',
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by UUID REFERENCES users(id),
    resolution_notes TEXT,
    satisfaction_rating INTEGER CHECK (satisfaction_rating BETWEEN 1 AND 5),
    satisfaction_comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ticket_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id UUID REFERENCES tickets(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    attachments JSONB DEFAULT '[]',
    is_internal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- NOTIFICATIONS
-- ============================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- announcement, grade, assignment, event, etc.
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB, -- {announcement_id, course_id, etc.}
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    channel VARCHAR(50) DEFAULT 'in_app' CHECK (channel IN ('in_app', 'push', 'email', 'sms')),
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    action_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_created ON notifications(created_at);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;

CREATE TABLE push_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL,
    platform VARCHAR(20) CHECK (platform IN ('ios', 'android', 'web')),
    device_info JSONB,
    is_active BOOLEAN DEFAULT TRUE,
    last_used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_push_tokens_user ON push_tokens(user_id);

-- ============================================
-- FACILITIES & BOOKINGS
-- ============================================

CREATE TABLE facilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_en VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    type VARCHAR(50) CHECK (type IN ('gym', 'pool', 'court', 'field', 'lab', 'computer_lab', 'study_space', 'other')),
    description_en TEXT,
    description_ar TEXT,
    location VARCHAR(255),
    building VARCHAR(100),
    floor VARCHAR(20),
    room_number VARCHAR(20),
    capacity INTEGER,
    amenities JSONB, -- ["wifi", "ac", "projector", etc.]
    image_urls JSONB DEFAULT '[]',
    booking_required BOOLEAN DEFAULT FALSE,
    booking_advance_days INTEGER DEFAULT 7,
    booking_duration_minutes INTEGER DEFAULT 60,
    operating_hours JSONB, -- [{day: "MON", open: "08:00", close: "22:00"}]
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE facility_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    facility_id UUID REFERENCES facilities(id),
    student_id UUID REFERENCES users(id),
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    purpose TEXT,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
    cancelled_at TIMESTAMP WITH TIME ZONE,
    cancellation_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- CAREER SERVICES
-- ============================================

CREATE TABLE job_postings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) NOT NULL,
    job_title_en VARCHAR(255) NOT NULL,
    job_title_ar VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    job_type VARCHAR(50) CHECK (job_type IN ('full_time', 'part_time', 'internship', 'contract', 'remote')),
    location VARCHAR(255),
    salary_range JSONB, -- {min, max, currency, period}
    requirements JSONB, -- ["skill1", "skill2", etc.]
    benefits JSONB,
    application_deadline DATE,
    start_date DATE,
    contact_email VARCHAR(255),
    application_url TEXT,
    posted_by UUID REFERENCES users(id),
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    view_count INTEGER DEFAULT 0,
    application_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE job_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES job_postings(id),
    student_id UUID REFERENCES users(id),
    resume_url TEXT,
    cover_letter TEXT,
    status VARCHAR(20) DEFAULT 'applied' CHECK (status IN ('applied', 'screening', 'interview', 'offered', 'accepted', 'rejected', 'withdrawn')),
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    UNIQUE(job_id, student_id)
);

-- ============================================
-- HEALTH & WELLNESS
-- ============================================

CREATE TABLE medical_appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    doctor_id UUID REFERENCES users(id),
    appointment_type VARCHAR(50),
    reason TEXT,
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_minutes INTEGER DEFAULT 30,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show')),
    notes TEXT,
    prescription TEXT,
    follow_up_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE health_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES users(id),
    record_type VARCHAR(50) CHECK (record_type IN ('vaccination', 'allergy', 'medication', 'condition', 'lab_result')),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE,
    expiry_date DATE,
    attachments JSONB DEFAULT '[]',
    is_confidential BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TRANSPORTATION
-- ============================================

CREATE TABLE shuttle_routes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    route_name_en VARCHAR(100) NOT NULL,
    route_name_ar VARCHAR(100) NOT NULL,
    description TEXT,
    color VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE shuttle_stops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    route_id UUID REFERENCES shuttle_routes(id),
    stop_name_en VARCHAR(100) NOT NULL,
    stop_name_ar VARCHAR(100) NOT NULL,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    sequence_order INTEGER NOT NULL,
    estimated_arrival_offset INTEGER DEFAULT 0, -- minutes from route start
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE shuttle_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    route_id UUID REFERENCES shuttle_routes(id),
    day_of_week VARCHAR(10) NOT NULL,
    departure_time TIME NOT NULL,
    frequency_minutes INTEGER,
    is_active BOOLEAN DEFAULT TRUE,
    valid_from DATE,
    valid_until DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE shuttle_vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vehicle_number VARCHAR(20) UNIQUE NOT NULL,
    route_id UUID REFERENCES shuttle_routes(id),
    capacity INTEGER,
    driver_id UUID REFERENCES users(id),
    gps_device_id VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    last_location JSONB, -- {latitude, longitude, heading, speed, updated_at}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DOCUMENT REQUESTS
-- ============================================

CREATE TABLE document_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_en VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    description TEXT,
    fee_amount DECIMAL(10,2) DEFAULT 0.00,
    processing_days INTEGER DEFAULT 3,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE document_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_number VARCHAR(50) UNIQUE NOT NULL,
    student_id UUID REFERENCES users(id),
    document_type_id UUID REFERENCES document_types(id),
    quantity INTEGER DEFAULT 1,
    purpose TEXT,
    delivery_method VARCHAR(20) CHECK (delivery_method IN ('pickup', 'email', 'postal')),
    delivery_address TEXT,
    status VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('submitted', 'processing', 'ready', 'delivered', 'cancelled')),
    fee_amount DECIMAL(10,2),
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'waived', 'refunded')),
    requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- AUDIT LOGGING
-- ============================================

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- ============================================
-- SYSTEM CONFIGURATION
-- ============================================

CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE app_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform VARCHAR(20) CHECK (platform IN ('ios', 'android', 'web')),
    version VARCHAR(20) NOT NULL,
    build_number INTEGER,
    release_notes_en TEXT,
    release_notes_ar TEXT,
    is_mandatory BOOLEAN DEFAULT FALSE,
    min_supported_version VARCHAR(20),
    released_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- VIEWS & MATERIALIZED VIEWS
-- ============================================

-- Student GPA View
CREATE OR REPLACE VIEW student_gpa_summary AS
SELECT 
    e.student_id,
    u.university_id,
    u.full_name,
    COUNT(DISTINCT e.offering_id) as total_courses,
    SUM(c.credits) as total_attempted_credits,
    SUM(CASE WHEN e.status = 'completed' THEN c.credits ELSE 0 END) as total_earned_credits,
    AVG(e.grade_points) as current_gpa,
    MAX(e.updated_at) as last_updated
FROM enrollments e
JOIN users u ON e.student_id = u.id
JOIN course_offerings o ON e.offering_id = o.id
JOIN courses c ON o.course_id = c.id
WHERE e.status IN ('completed', 'enrolled')
GROUP BY e.student_id, u.university_id, u.full_name;

-- Course Enrollment Statistics
CREATE OR REPLACE VIEW course_enrollment_stats AS
SELECT 
    o.id as offering_id,
    c.code as course_code,
    c.name_en as course_name,
    s.code as semester_code,
    o.section_number,
    o.max_capacity,
    o.enrolled_count,
    o.waitlist_count,
    o.status,
    CASE 
        WHEN o.enrolled_count >= o.max_capacity THEN 'Full'
        WHEN o.enrolled_count::float / o.max_capacity > 0.8 THEN 'Almost Full'
        ELSE 'Available'
    END as availability_status
FROM course_offerings o
JOIN courses c ON o.course_id = c.id
JOIN semesters s ON o.semester_id = s.id
WHERE s.is_current = TRUE;

-- Attendance Rate per Course
CREATE OR REPLACE VIEW student_attendance_rate AS
SELECT 
    ar.student_id,
    ar.session_id,
    o.course_id,
    c.code as course_code,
    COUNT(*) FILTER (WHERE ar.status = 'present') as present_count,
    COUNT(*) FILTER (WHERE ar.status = 'absent') as absent_count,
    COUNT(*) FILTER (WHERE ar.status = 'late') as late_count,
    COUNT(*) as total_sessions,
    ROUND(
        COUNT(*) FILTER (WHERE ar.status IN ('present', 'late'))::numeric / 
        NULLIF(COUNT(*), 0) * 100, 
        2
    ) as attendance_percentage
FROM attendance_records ar
JOIN attendance_sessions s ON ar.session_id = s.id
JOIN course_offerings o ON s.offering_id = o.id
JOIN courses c ON o.course_id = c.id
GROUP BY ar.student_id, ar.session_id, o.course_id, c.code;

-- ============================================
-- TRIGGERS
-- ============================================

-- Update updated_at timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
    BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_course_offerings_updated_at
    BEFORE UPDATE ON course_offerings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_enrollments_updated_at
    BEFORE UPDATE ON enrollments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-update course offering enrolled count
CREATE OR REPLACE FUNCTION update_offering_enrollment_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' AND NEW.status = 'enrolled' THEN
        UPDATE course_offerings SET enrolled_count = enrolled_count + 1 WHERE id = NEW.offering_id;
    ELSIF TG_OP = 'DELETE' AND OLD.status = 'enrolled' THEN
        UPDATE course_offerings SET enrolled_count = enrolled_count - 1 WHERE id = OLD.offering_id;
    ELSIF TG_OP = 'UPDATE' THEN
        IF OLD.status = 'enrolled' AND NEW.status != 'enrolled' THEN
            UPDATE course_offerings SET enrolled_count = enrolled_count - 1 WHERE id = NEW.offering_id;
        ELSIF OLD.status != 'enrolled' AND NEW.status = 'enrolled' THEN
            UPDATE course_offerings SET enrolled_count = enrolled_count + 1 WHERE id = NEW.offering_id;
        END IF;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_offering_enrollment
    AFTER INSERT OR UPDATE OR DELETE ON enrollments
    FOR EACH ROW EXECUTE FUNCTION update_offering_enrollment_count();

-- ============================================
-- SEED DATA (Sample)
-- ============================================

-- Insert sample department
INSERT INTO departments (code, name_en, name_ar, description) VALUES
('CS', 'Computer Science', 'علوم الحاسوب', 'Department of Computer Science and Information Technology');

-- Insert sample program
INSERT INTO programs (department_id, code, name_en, name_ar, degree_type, duration_years, total_credits_required) VALUES
((SELECT id FROM departments WHERE code = 'CS'), 'BSCS', 'Bachelor of Science in Computer Science', 'بكالوريوس علوم الحاسوب', 'bachelor', 4, 120);

-- Insert sample courses
INSERT INTO courses (code, name_en, name_ar, credits, lecture_hours, department_id, level) VALUES
('CS101', 'Introduction to Programming', 'مقدمة في البرمجة', 3, 3, (SELECT id FROM departments WHERE code = 'CS'), 1),
('CS102', 'Data Structures', 'هياكل البيانات', 3, 3, (SELECT id FROM departments WHERE code = 'CS'), 1),
('CS201', 'Algorithms', 'الخوارزميات', 3, 3, (SELECT id FROM departments WHERE code = 'CS'), 2);

-- Insert current semester
INSERT INTO semesters (code, name_en, name_ar, start_date, end_date, registration_start, registration_end, is_current) VALUES
('2024-FALL', 'Fall 2024', 'فصل خريف 2024', '2024-09-01', '2024-12-31', '2024-08-01', '2024-08-25', TRUE);
```

---

This is Part 1 of the comprehensive blueprint. Due to length constraints, I'll create separate files for the remaining sections including project structure, development roadmap, code snippets, API documentation, security checklist, and more.
