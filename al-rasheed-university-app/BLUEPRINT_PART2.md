# Al Rasheed University Student App - Blueprint Part 2
## Project Structure, Roadmap & Implementation Guide

---

## 5. Project Folder Structure

### Mobile App (React Native + Expo)

```
al-rasheed-student-app/
├── apps/
│   ├── mobile/                    # React Native mobile app
│   │   ├── app/                   # App screens (Expo Router)
│   │   │   ├── (auth)/           # Authentication flow
│   │   │   │   ├── login.tsx
│   │   │   │   ├── register.tsx
│   │   │   │   ├── forgot-password.tsx
│   │   │   │   └── _layout.tsx
│   │   │   ├── (tabs)/           # Main tab navigation
│   │   │   │   ├── index.tsx     # Home/Dashboard
│   │   │   │   ├── courses.tsx
│   │   │   │   ├── schedule.tsx
│   │   │   │   ├── announcements.tsx
│   │   │   │   ├── profile.tsx
│   │   │   │   └── _layout.tsx
│   │   │   ├── courses/
│   │   │   │   ├── [id].tsx
│   │   │   │   ├── enrollment.tsx
│   │   │   │   └── materials.tsx
│   │   │   ├── grades/
│   │   │   ├── attendance/
│   │   │   ├── finance/
│   │   │   ├── library/
│   │   │   ├── events/
│   │   │   ├── messages/
│   │   │   ├── settings/
│   │   │   └── _layout.tsx       # Root layout
│   │   ├── components/           # Reusable UI components
│   │   │   ├── ui/              # Base components
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Text.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Avatar.tsx
│   │   │   │   ├── IconButton.tsx
│   │   │   │   └── index.ts
│   │   │   ├── academic/        # Academic-specific components
│   │   │   │   ├── CourseCard.tsx
│   │   │   │   ├── ScheduleGrid.tsx
│   │   │   │   ├── GradeTable.tsx
│   │   │   │   ├── AttendanceChart.tsx
│   │   │   │   └── index.ts
│   │   │   ├── dashboard/       # Dashboard widgets
│   │   │   │   ├── UpcomingClasses.tsx
│   │   │   │   ├── DeadlineWidget.tsx
│   │   │   │   ├── AnnouncementCard.tsx
│   │   │   │   ├── QuickActions.tsx
│   │   │   │   └── index.ts
│   │   │   ├── common/          # Common components
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Loading.tsx
│   │   │   │   ├── ErrorBoundary.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   ├── hooks/               # Custom React hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useCourses.ts
│   │   │   ├── useGrades.ts
│   │   │   ├── useAttendance.ts
│   │   │   ├── useNotifications.ts
│   │   │   ├── useOffline.ts
│   │   │   ├── useBiometric.ts
│   │   │   └── index.ts
│   │   ├── services/            # API & external services
│   │   │   ├── api/
│   │   │   │   ├── client.ts    # Axios/fetch setup
│   │   │   │   ├── auth.ts
│   │   │   │   ├── courses.ts
│   │   │   │   ├── grades.ts
│   │   │   │   ├── announcements.ts
│   │   │   │   └── index.ts
│   │   │   ├── socket.ts        # WebSocket connection
│   │   │   ├── notifications.ts # Push notifications
│   │   │   ├── storage.ts       # Secure storage
│   │   │   └── index.ts
│   │   ├── store/               # State management (Zustand)
│   │   │   ├── authStore.ts
│   │   │   ├── courseStore.ts
│   │   │   ├── notificationStore.ts
│   │   │   ├── settingsStore.ts
│   │   │   └── index.ts
│   │   ├── utils/               # Utility functions
│   │   │   ├── formatters.ts
│   │   │   ├── validators.ts
│   │   │   ├── dates.ts
│   │   │   ├── colors.ts
│   │   │   └── index.ts
│   │   ├── theme/               # Theme configuration
│   │   │   ├── index.ts
│   │   │   ├── colors.ts
│   │   │   ├── typography.ts
│   │   │   ├── spacing.ts
│   │   │   └── darkMode.ts
│   │   ├── i18n/                # Internationalization
│   │   │   ├── locales/
│   │   │   │   ├── en.json
│   │   │   │   └── ar.json
│   │   │   ├── config.ts
│   │   │   └── index.ts
│   │   ├── database/            # WatermelonDB setup
│   │   │   ├── schema.ts
│   │   │   ├── models/
│   │   │   │   ├── Course.ts
│   │   │   │   ├── Announcement.ts
│   │   │   │   └── index.ts
│   │   │   ├── sync.ts
│   │   │   └── index.ts
│   │   ├── constants/
│   │   │   ├── config.ts
│   │   │   ├── routes.ts
│   │   │   └── index.ts
│   │   ├── types/               # TypeScript types
│   │   │   ├── api.ts
│   │   │   ├── models.ts
│   │   │   └── index.ts
│   │   ├── assets/              # Images, fonts, icons
│   │   │   ├── images/
│   │   │   ├── fonts/
│   │   │   └── icons/
│   │   ├── config/              # App configuration
│   │   │   ├── app.json
│   │   │   └── eas.json
│   │   ├── App.tsx
│   │   ├── babel.config.js
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── web/                     # Next.js web dashboard
│       ├── src/
│       │   ├── app/            # App router pages
│       │   ├── components/     # React components
│       │   ├── hooks/          # Custom hooks
│       │   ├── services/       # API clients
│       │   ├── store/          # State management
│       │   ├── styles/         # Global styles
│       │   ├── utils/          # Utilities
│       │   └── types/          # TypeScript types
│       ├── public/
│       ├── next.config.js
│       ├── tailwind.config.js
│       └── package.json
│
├── packages/                    # Shared packages
│   ├── ui/                     # Shared UI components
│   ├── utils/                  # Shared utilities
│   ├── types/                  # Shared TypeScript types
│   └── api-client/             # Shared API client
│
├── backend/                     # NestJS backend
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── common/             # Common decorators, filters, guards
│   │   │   ├── decorators/
│   │   │   ├── filters/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   └── pipes/
│   │   ├── config/             # Configuration
│   │   │   ├── database.config.ts
│   │   │   ├── jwt.config.ts
│   │   │   └── index.ts
│   │   ├── modules/            # Feature modules
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── strategies/
│   │   │   │   ├── dto/
│   │   │   │   └── entities/
│   │   │   ├── users/
│   │   │   ├── courses/
│   │   │   ├── enrollments/
│   │   │   ├── grades/
│   │   │   ├── attendance/
│   │   │   ├── announcements/
│   │   │   ├── notifications/
│   │   │   ├── messaging/
│   │   │   ├── finance/
│   │   │   ├── library/
│   │   │   ├── events/
│   │   │   └── ...
│   │   ├── database/           # Database migrations, seeds
│   │   │   ├── migrations/
│   │   │   ├── seeds/
│   │   │   └── typeorm.config.ts
│   │   └── types/
│   ├── test/                   # E2E tests
│   ├── docker/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   ├── .env.example
│   ├── nest-cli.json
│   ├── tsconfig.json
│   └── package.json
│
├── docs/                       # Documentation
│   ├── api/                   # API documentation
│   ├── architecture/          # Architecture diagrams
│   ├── deployment/            # Deployment guides
│   └── user-guides/           # User manuals
│
├── scripts/                    # Build & deployment scripts
│   ├── deploy.sh
│   ├── seed-db.ts
│   └── generate-api-docs.sh
│
├── .github/                    # GitHub Actions workflows
│   └── workflows/
│       ├── ci.yml
│       ├── cd-mobile.yml
│       └── cd-backend.yml
│
├── .gitignore
├── README.md
├── turbo.json                 # Turborepo config (monorepo)
└── package.json               # Root package.json
```

---

## 6. Development Roadmap

### Phase 1: MVP (Months 1-3) - **Core Foundation**

**Week 1-2: Project Setup & Infrastructure**
- [ ] Initialize monorepo with Turborepo
- [ ] Set up React Native + Expo mobile app
- [ ] Configure NestJS backend
- [ ] Set up PostgreSQL database
- [ ] Configure Keycloak for authentication
- [ ] Implement CI/CD pipelines
- [ ] Set up development, staging, production environments

**Week 3-4: Authentication & User Profiles**
- [ ] OAuth2/SAML integration with university SSO
- [ ] Login/logout flow with branded UI
- [ ] JWT token management (access + refresh)
- [ ] Biometric authentication setup
- [ ] User profile viewing and editing
- [ ] Digital student ID card generation
- [ ] MFA implementation

**Week 5-6: Dashboard & Navigation**
- [ ] Main tab navigation structure
- [ ] Home dashboard with widgets
- [ ] University-branded header with logo
- [ ] Quick actions menu
- [ ] Notification center (basic)
- [ ] Settings screen
- [ ] Dark/light mode toggle

**Week 7-8: Course Management (Read)**
- [ ] Course listing with filters
- [ ] Course detail view
- [ ] Weekly schedule view
- [ ] Instructor information
- [ ] Classroom locations
- [ ] Offline caching for courses

**Week 9-10: Announcements & News**
- [ ] Announcement feed (categorized)
- [ ] Push notification integration
- [ ] Read/unread tracking
- [ ] Bookmark functionality
- [ ] Urgent announcement highlighting (peach accent)
- [ ] Search and filter

**Week 11-12: Testing & Launch Prep**
- [ ] Unit testing (Jest)
- [ ] Integration testing
- [ ] E2E testing (Detox)
- [ ] Performance optimization
- [ ] Security audit
- [ ] Beta testing with students
- [ ] App Store & Play Store submission
- [ ] MVP Launch! 🚀

**MVP Deliverables:**
- ✅ Secure authentication with university SSO
- ✅ Personalized dashboard
- ✅ Course browsing and schedule
- ✅ Real-time announcements
- ✅ Push notifications
- ✅ Basic profile management
- ✅ Digital student ID

---

### Phase 2: v1.0 (Months 4-6) - **Academic Features**

**Month 4: Enrollment & Registration**
- [ ] Course enrollment system
- [ ] Prerequisite validation
- [ ] Schedule conflict detection
- [ ] Seat availability checking
- [ ] Waitlist management
- [ ] Add/drop functionality
- [ ] Registration history

**Month 5: Grades & Academic Records**
- [ ] Grade viewing per course
- [ ] GPA calculation (current & cumulative)
- [ ] Unofficial transcript view
- [ ] Degree progress tracker
- [ ] Visual charts (brand colors)
- [ ] GPA calculator (what-if scenarios)
- [ ] Academic standing display

**Month 6: Attendance & Assessments**
- [ ] Attendance tracking per course
- [ ] QR code check-in system
- [ ] Attendance percentage visualization
- [ ] Absence request submission
- [ ] Assignment deadline tracking
- [ ] Submission status viewing
- [ ] Assessment grade breakdown
- [ ] Exam schedule with countdown

**v1.0 Release Features:**
- All MVP features PLUS:
- ✅ Course registration
- ✅ Grades & transcripts
- ✅ Attendance tracking
- ✅ Assignment deadlines
- ✅ Exam schedules
- ✅ Degree progress tracking

---

### Phase 3: v2.0 (Months 7-9) - **Communication & Services**

**Month 7: Messaging & Collaboration**
- [ ] In-app messaging (student ↔ teacher)
- [ ] Group chats for courses
- [ ] Message bubbles (navy blue sent, light blue received)
- [ ] File sharing in messages
- [ ] Video conferencing integration
- [ ] Discussion forums
- [ ] Anonymous question submission

**Month 8: Financial Services**
- [ ] Tuition fee viewing
- [ ] Payment gateway integration
- [ ] Payment history
- [ ] Invoice download
- [ ] Scholarship applications
- [ ] Installment plan setup
- [ ] Financial aid tracking

**Month 9: Library & Campus Life**
- [ ] Library catalog search
- [ ] Book availability checking
- [ ] Book reservation system
- [ ] Study room booking
- [ ] Event calendar
- [ ] Event registration
- [ ] Club management
- [ ] Campus map integration

**v2.0 Release Features:**
- All v1.0 features PLUS:
- ✅ In-app messaging
- ✅ Fee payment
- ✅ Library services
- ✅ Event management
- ✅ Campus navigation
- ✅ Club activities

---

### Phase 4: v3.0 (Months 10-12) - **Advanced Features**

**Month 10: Career & Health Services**
- [ ] Job board integration
- [ ] Internship listings
- [ ] CV builder
- [ ] Career counseling booking
- [ ] Medical appointment booking
- [ ] Health records viewing
- [ ] Wellness resources

**Month 11: Transportation & Facilities**
- [ ] Shuttle real-time tracking
- [ ] Bus schedules
- [ ] Parking reservation
- [ ] Facility booking (gym, courts)
- [ ] Cafeteria menu
- [ ] Food ordering system
- [ ] Dormitory management

**Month 12: AI & Smart Features**
- [ ] AI study assistant chatbot
- [ ] Course recommendation engine
- [ ] Smart schedule optimizer
- [ ] Predictive analytics
- [ ] AR campus navigation
- [ ] Voice commands
- [ ] Automated note-taking

**v3.0 Release Features:**
- All v2.0 features PLUS:
- ✅ Career services
- ✅ Health & wellness
- ✅ Transportation tracking
- ✅ Facility bookings
- ✅ AI-powered features
- ✅ Smart campus integration

---

### Future Phases (Year 2+)

**Phase 5: Advanced Analytics & Reporting**
- Learning analytics dashboard
- Early warning system for at-risk students
- Institutional reporting
- Alumni tracking
- Employer feedback integration

**Phase 6: Multi-Tenant & Expansion**
- Support for multiple universities
- White-label customization
- Franchise model
- Partner integrations

**Phase 7: Research & Innovation**
- Research publication database
- Lab equipment reservation
- Grant application system
- Collaboration tools
- Citation management

---

## 7. Key Code Snippets

### 7.1 Theme Configuration with University Colors

```typescript
// theme/index.ts
import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import { universityColors, darkUniversityColors } from './colors';

export const lightTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: universityColors.primary[900],
    background: universityColors.background.primary,
    card: universityColors.background.primary,
    text: universityColors.text.primary,
    border: universityColors.border,
    notification: universityColors.accent[300],
  },
};

export const darkTheme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: universityColors.primary[400],
    background: darkUniversityColors.background.primary,
    card: darkUniversityColors.background.secondary,
    text: darkUniversityColors.text.primary,
    border: darkUniversityColors.border,
    notification: universityColors.accent[400],
  },
};

export const getThemeColors = (isDark: boolean) => 
  isDark ? darkUniversityColors : universityColors;
```

### 7.2 Auth Flow with Branded UI

```typescript
// app/(auth)/login.tsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Input, Spinner } from '@/components/ui';
import { theme } from '@/theme';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';

export default function LoginScreen() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { login, isLoading, error } = useAuth();
  
  const [universityId, setUniversityId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await login(universityId, password);
      router.replace('/(tabs)');
    } catch (err) {
      // Error handled by useAuth hook
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* University Logo */}
        <Image
          source={require('@/assets/images/university-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        
        <Text style={styles.title}>{t('login.welcome')}</Text>
        <Text style={styles.subtitle}>{t('login.subtitle')}</Text>

        {/* University ID Input */}
        <Input
          label={t('login.universityId')}
          placeholder={t('login.universityIdPlaceholder')}
          value={universityId}
          onChangeText={setUniversityId}
          autoCapitalize="none"
          autoCorrect={false}
          icon="user"
        />

        {/* Password Input */}
        <Input
          label={t('login.password')}
          placeholder={t('login.passwordPlaceholder')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon="lock"
        />

        {/* Forgot Password Link */}
        <Button
          variant="link"
          onPress={() => router.push('/(auth)/forgot-password')}
          style={styles.forgotPassword}
        >
          {t('login.forgotPassword')}
        </Button>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Login Button */}
        <Button
          variant="primary"
          size="lg"
          onPress={handleLogin}
          disabled={isLoading || !universityId || !password}
          style={styles.loginButton}
        >
          {isLoading ? <Spinner color={theme.colors.text.inverse} /> : t('login.button')}
        </Button>

        {/* Language Toggle */}
        <Button
          variant="outline"
          onPress={() => i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en')}
          style={styles.languageButton}
        >
          {i18n.language === 'en' ? 'العربية' : 'English'}
        </Button>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>{t('login.footer')}</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing['6xl'],
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: theme.spacing['4xl'],
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.primary[900],
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing['5xl'],
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: theme.spacing.sm,
  },
  errorContainer: {
    backgroundColor: theme.colors.status.errorLight,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginVertical: theme.spacing.lg,
  },
  errorText: {
    color: theme.colors.status.error,
    fontSize: theme.typography.fontSize.sm,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.primary[900],
  },
  languageButton: {
    marginTop: theme.spacing.lg,
    borderColor: theme.colors.primary[900],
  },
  footer: {
    padding: theme.spacing['4xl'],
    alignItems: 'center',
  },
  footerText: {
    color: theme.colors.text.tertiary,
    fontSize: theme.typography.fontSize.xs,
  },
});
```

### 7.3 API Client Setup

```typescript
// services/api/client.ts
import axios, { 
  AxiosInstance, 
  AxiosError, 
  InternalAxiosRequestConfig,
  AxiosResponse 
} from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL, API_TIMEOUT } from '@/constants/config';

class ApiClient {
  private instance: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: Error) => void;
  }> = [];

  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': 'en',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request Interceptor
    this.instance.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await SecureStore.getItemAsync('access_token');
        
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add language header based on current locale
        const language = await SecureStore.getItemAsync('language') || 'en';
        if (config.headers) {
          config.headers['Accept-Language'] = language;
        }

        return config;
      },
      (error: AxiosError) => Promise.reject(error)
    );

    // Response Interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & {
          _retry?: boolean;
        };

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                if (originalRequest.headers) {
                  originalRequest.headers.Authorization = `Bearer ${token}`;
                }
                return this.instance(originalRequest);
              })
              .catch((err) => Promise.reject(err));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const refreshToken = await SecureStore.getItemAsync('refresh_token');
            
            if (!refreshToken) {
              throw new Error('No refresh token available');
            }

            const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
              refreshToken,
            });

            const { accessToken } = response.data;
            await SecureStore.setItemAsync('access_token', accessToken);

            this.processQueue(null, accessToken);
            
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            }

            return this.instance(originalRequest);
          } catch (refreshError) {
            this.processQueue(refreshError as Error, null);
            await SecureStore.deleteItemAsync('access_token');
            await SecureStore.deleteItemAsync('refresh_token');
            // Redirect to login
            window.location.href = '/(auth)/login';
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  private processQueue(error: Error | null, token: string | null) {
    this.failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else if (token) {
        prom.resolve(token);
      }
    });
    this.failedQueue = [];
  }

  public getInstance(): AxiosInstance {
    return this.instance;
  }
}

// Export singleton instance
export const apiClient = new ApiClient().getInstance();

// API service modules
export const authService = {
  login: (universityId: string, password: string) =>
    apiClient.post('/auth/login', { universityId, password }),
  
  logout: () => apiClient.post('/auth/logout'),
  
  refreshToken: () => apiClient.post('/auth/refresh'),
  
  me: () => apiClient.get('/auth/me'),
};

export const courseService = {
  getAll: (params?: any) => apiClient.get('/courses', { params }),
  getById: (id: string) => apiClient.get(`/courses/${id}`),
  getSchedule: (semesterId: string) => 
    apiClient.get(`/courses/schedule/${semesterId}`),
  enroll: (courseId: string) => 
    apiClient.post(`/courses/${courseId}/enroll`),
  drop: (courseId: string) => 
    apiClient.delete(`/courses/${courseId}/enroll`),
};

export const announcementService = {
  getAll: (params?: any) => apiClient.get('/announcements', { params }),
  getById: (id: string) => apiClient.get(`/announcements/${id}`),
  markAsRead: (id: string) => 
    apiClient.post(`/announcements/${id}/read`),
  bookmark: (id: string) => 
    apiClient.post(`/announcements/${id}/bookmark`),
};

export const gradeService = {
  getTranscript: () => apiClient.get('/grades/transcript'),
  getGPA: () => apiClient.get('/grades/gpa'),
  getByCourse: (courseId: string) => 
    apiClient.get(`/grades/courses/${courseId}`),
};
```

### 7.4 State Management (Zustand)

```typescript
// store/authStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { authService } from '@/services/api';
import { User } from '@/types/models';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (universityId: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  clearError: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (universityId: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authService.login(universityId, password);
          const { accessToken, refreshToken, user } = response.data;

          // Store tokens securely
          await SecureStore.setItemAsync('access_token', accessToken);
          await SecureStore.setItemAsync('refresh_token', refreshToken);

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.response?.data?.message || 'Login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        try {
          await authService.logout();
        } catch (error) {
          // Ignore logout errors
        } finally {
          // Clear local state
          await SecureStore.deleteItemAsync('access_token');
          await SecureStore.deleteItemAsync('refresh_token');
          
          set({
            user: null,
            isAuthenticated: false,
            error: null,
          });
        }
      },

      updateUser: (user: Partial<User>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...user } });
        }
      },

      clearError: () => set({ error: null }),

      hydrate: async () => {
        const token = await SecureStore.getItemAsync('access_token');
        if (token) {
          try {
            const response = await authService.me();
            set({
              user: response.data,
              isAuthenticated: true,
            });
          } catch (error) {
            // Token invalid, clear state
            await get().logout();
          }
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => SecureStore),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
```

### 7.5 Push Notification Configuration

```typescript
// services/notifications.ts
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { apiClient } from './api/client';
import { theme } from '@/theme';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotificationReceivedAsync: async (notification) => {
    // Handle notification received while app is open
    const { data } = notification.request.content;
    
    // Show banner even when app is foregrounded
    return {
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    };
  },

  handleNotificationActionPressAsync: async (action) => {
    // Handle notification action buttons
    const { actionIdentifier, notification } = action;
    
    if (actionIdentifier === 'view') {
      // Navigate to the relevant screen
      const { type, id } = notification.request.content.data;
      // Use deep linking or navigation
    }
  },
});

export class NotificationService {
  static async registerForPushNotifications(): Promise<string | null> {
    if (!Device.isDevice) {
      console.log('Push notifications only work on physical devices');
      return null;
    }

    // Request permissions
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get push notification permission');
      return null;
    }

    // Get Expo push token
    const token = (await Notifications.getExpoPushTokenAsync({
      projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
    })).data;

    // Register token with backend
    await this.registerTokenWithBackend(token);

    // Configure Android channel
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: theme.colors.primary[900],
        sound: 'default',
      });

      // Urgent announcements channel
      await Notifications.setNotificationChannelAsync('urgent', {
        name: 'Urgent Announcements',
        importance: Notifications.AndroidImportance.URGENT,
        vibrationPattern: [0, 500, 500, 500],
        lightColor: theme.colors.accent[300],
        sound: 'urgent',
        lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      });
    }

    return token;
  }

  static async registerTokenWithBackend(token: string) {
    try {
      await apiClient.post('/notifications/register-token', {
        token,
        platform: Platform.OS,
        deviceInfo: {
          brand: Device.brand,
          modelName: Device.modelName,
          osName: Device.osName,
          osVersion: Device.osVersion,
        },
      });
    } catch (error) {
      console.error('Failed to register push token:', error);
    }
  }

  static async sendLocalNotification(title: string, body: string, data?: any) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        color: theme.colors.primary[900],
      },
      trigger: null, // Send immediately
    });
  }

  static async scheduleNotification(
    title: string,
    body: string,
    trigger: Date | number,
    data?: any
  ) {
    const triggerConfig = typeof trigger === 'number'
      ? { seconds: trigger }
      : { date: trigger };

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
      },
      trigger: triggerConfig,
    });
  }

  static async cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  static async getBadgeCount(): Promise<number> {
    return await Notifications.getBadgeCountAsync();
  }

  static async setBadgeCount(count: number) {
    await Notifications.setBadgeCountAsync(count);
  }
}

// Hook for managing notifications
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

export const usePushNotifications = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      NotificationService.registerForPushNotifications();
    }
  }, [isAuthenticated]);

  return null;
};
```

### 7.6 Sample Styled Components

```typescript
// components/ui/Card.tsx
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/theme';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'accent';
  style?: ViewStyle;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  style,
  onPress,
}) => {
  const cardStyles = [
    styles.card,
    styles[variant],
    style,
  ];

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component style={cardStyles} onPress={onPress}>
      {children}
    </Component>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
  },
  default: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  elevated: {
    ...theme.shadows.md,
  },
  outlined: {
    borderWidth: 2,
    borderColor: theme.colors.primary[900],
    backgroundColor: 'transparent',
  },
  accent: {
    backgroundColor: theme.colors.accent[50],
    borderWidth: 1,
    borderColor: theme.colors.accent[200],
  },
});

// components/ui/Badge.tsx
import React from 'react';
import { Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '@/theme';

type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  style,
}) => {
  return (
    <View style={[styles.badge, styles[variant], styles[size], style]}>
      <Text style={[styles.text, styles[`${variant}Text`], styles[`${size}Text`]}>
        {children}
      </Text>
    </View>
  );
};

const badgeColors = {
  primary: {
    bg: theme.colors.primary[100],
    text: theme.colors.primary[900],
  },
  secondary: {
    bg: theme.colors.secondary[100],
    text: theme.colors.secondary[900],
  },
  accent: {
    bg: theme.colors.accent[100],
    text: theme.colors.accent[900],
  },
  success: {
    bg: theme.colors.status.successLight,
    text: theme.colors.status.success,
  },
  warning: {
    bg: theme.colors.status.warningLight,
    text: theme.colors.status.warning,
  },
  error: {
    bg: theme.colors.status.errorLight,
    text: theme.colors.status.error,
  },
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: theme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  lg: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  primary: {
    backgroundColor: badgeColors.primary.bg,
  },
  secondary: {
    backgroundColor: badgeColors.secondary.bg,
  },
  accent: {
    backgroundColor: badgeColors.accent.bg,
  },
  success: {
    backgroundColor: badgeColors.success.bg,
  },
  warning: {
    backgroundColor: badgeColors.warning.bg,
  },
  error: {
    backgroundColor: badgeColors.error.bg,
  },
  text: {
    fontWeight: '600',
  },
  primaryText: {
    color: badgeColors.primary.text,
  },
  secondaryText: {
    color: badgeColors.secondary.text,
  },
  accentText: {
    color: badgeColors.accent.text,
  },
  successText: {
    color: badgeColors.success.text,
  },
  warningText: {
    color: badgeColors.warning.text,
  },
  errorText: {
    color: badgeColors.error.text,
  },
  smText: {
    fontSize: theme.typography.fontSize.xs,
  },
  mdText: {
    fontSize: theme.typography.fontSize.sm,
  },
  lgText: {
    fontSize: theme.typography.fontSize.base,
  },
});

// components/dashboard/AnnouncementCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Badge, Text as UIText } from '@/components/ui';
import { theme } from '@/theme';
import { Announcement } from '@/types/models';
import { formatDate } from '@/utils/dates';

interface AnnouncementCardProps {
  announcement: Announcement;
  onPress: () => void;
}

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
  announcement,
  onPress,
}) => {
  const isUrgent = announcement.priority === 'urgent';

  return (
    <Card
      variant={isUrgent ? 'accent' : 'elevated'}
      style={[styles.card, isUrgent && styles.urgentCard]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <Badge 
          variant={getCategoryBadgeVariant(announcement.category)}
          size="sm"
        >
          {announcement.category}
        </Badge>
        
        {announcement.priority === 'urgent' && (
          <Badge variant="error" size="sm">
            URGENT
          </Badge>
        )}
      </View>

      <Text style={[styles.title, isUrgent && styles.urgentTitle]}>
        {announcement.title}
      </Text>

      <UIText numberOfLines={2} style={styles.content}>
        {announcement.content}
      </UIText>

      <View style={styles.footer}>
        <Text style={styles.date}>
          {formatDate(announcement.createdAt)}
        </Text>
        
        {!announcement.isRead && (
          <View style={styles.unreadDot} />
        )}
      </View>
    </Card>
  );
};

const getCategoryBadgeVariant = (category: string): BadgeVariant => {
  const variants: Record<string, BadgeVariant> = {
    course: 'primary',
    department: 'secondary',
    program: 'secondary',
    university: 'primary',
    urgent: 'error',
    event: 'accent',
  };
  return variants[category] || 'primary';
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  urgentCard: {
    backgroundColor: theme.colors.accent[50],
    borderColor: theme.colors.accent[300],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  urgentTitle: {
    color: theme.colors.accent[700],
  },
  content: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.tertiary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary[900],
  },
});
```

### 7.7 Offline Sync Implementation

```typescript
// database/sync.ts
import { Database } from '@nozbe/watermelondb';
import { synchronize } from '@nozbe/watermelondb/sync';
import { apiClient } from '@/services/api';
import { sanitizeQueryParams } from '@/utils/formatters';

interface SyncParams {
  database: Database;
  lastPulledAt?: number;
}

export const performSync = async ({ database, lastPulledAt }: SyncParams) => {
  try {
    await synchronize({
      database,
      pullChanges: async ({ lastPulledAt, schemaVersion }) => {
        const response = await apiClient.get('/sync/pull', {
          params: {
            last_pulled_at: lastPulledAt,
            schema_version: schemaVersion,
          },
        });

        const { changes, timestamp } = response.data;

        return {
          changes,
          timestamp,
        };
      },

      pushChanges: async ({ changes, lastPulledAt }) => {
        await apiClient.post('/sync/push', {
          changes,
          last_pulled_at: lastPulledAt,
        });
      },

      conflictsResolver: async (conflicts) => {
        // Resolve conflicts using timestamp-based strategy
        return conflicts.map((conflict) => ({
          recordId: conflict.local.id,
          win: conflict.remote.updated_at > conflict.local.updated_at
            ? 'remote'
            : 'local',
        }));
      },
    });
  } catch (error) {
    console.error('Sync failed:', error);
    throw error;
  }
};

// Hook for managing offline status and sync
import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useDatabase } from '@nozbe/watermelondb/ReactProvider';

export const useOfflineSync = () => {
  const database = useDatabase();
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  useEffect(() => {
    // Subscribe to network status
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isConnected ?? false;
      setIsOnline(connected);

      // Auto-sync when coming back online
      if (connected && !isSyncing) {
        sync();
      }
    });

    return () => unsubscribe();
  }, []);

  const sync = async () => {
    if (isSyncing || !isOnline) return;

    setIsSyncing(true);
    try {
      await performSync({ database });
      setLastSyncedAt(new Date());
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  return {
    isOnline,
    isSyncing,
    lastSyncedAt,
    sync,
  };
};
```

### 7.8 Real-time Features Setup

```typescript
// services/socket.ts
import io, { Socket } from 'socket.io-client';
import { SOCKET_URL } from '@/constants/config';
import * as SecureStore from 'expo-secure-store';

class SocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect(userId: string) {
    if (this.socket?.connected) {
      return;
    }

    const token = SecureStore.getItem('access_token');

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: {
        token,
        userId,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('Max reconnection attempts reached');
      }
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Join a room (e.g., course room, conversation room)
  joinRoom(roomId: string) {
    this.socket?.emit('join_room', { roomId });
  }

  leaveRoom(roomId: string) {
    this.socket?.emit('leave_room', { roomId });
  }

  // Listen to events
  on(event: string, callback: (...args: any[]) => void) {
    this.socket?.on(event, callback);
  }

  off(event: string, callback?: (...args: any[]) => void) {
    this.socket?.off(event, callback);
  }

  // Emit events
  emit(event: string, data: any) {
    this.socket?.emit(event, data);
  }

  // Specific event handlers
  onNewMessage(callback: (message: any) => void) {
    this.on('new_message', callback);
  }

  onNewNotification(callback: (notification: any) => void) {
    this.on('new_notification', callback);
  }

  onAnnouncementUpdate(callback: (announcement: any) => void) {
    this.on('announcement_update', callback);
  }

  onAttendanceSessionStart(callback: (session: any) => void) {
    this.on('attendance_session_start', callback);
  }

  onGradeUpdate(callback: (grade: any) => void) {
    this.on('grade_update', callback);
  }
}

// Export singleton instance
export const socketService = new SocketService();

// Hook for real-time features
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

export const useRealtimeUpdates = () => {
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      socketService.connect(user.id);

      // Join user-specific rooms
      socketService.joinRoom(`user:${user.id}`);
      
      // Join course rooms based on enrolled courses
      // user.courses.forEach(course => {
      //   socketService.joinRoom(`course:${course.id}`);
      // });

      return () => {
        socketService.disconnect();
      };
    }
  }, [isAuthenticated, user]);

  return socketService;
};
```

---

This concludes Part 2 of the blueprint. Part 3 will include API documentation, security checklist, testing strategy, deployment guide, and more.
