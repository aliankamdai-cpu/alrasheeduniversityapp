# Al Rasheed University Student App - Blueprint Part 3
## API Documentation, Security, Testing & Deployment

---

## 8. API Documentation Template

### Base URL
```
Production: https://api.alrasheed.edu.sy/api/v1
Staging: https://api-staging.alrasheed.edu.sy/api/v1
Development: http://localhost:3000/api/v1
```

### Authentication
All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

### Common Response Format
```json
{
  "success": true,
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "message": "Operation successful"
}
```

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

### Authentication Endpoints

#### POST /auth/login
Authenticate user with university credentials.

**Request:**
```json
{
  "universityId": "2024001234",
  "password": "securePassword123",
  "mfaCode": "123456" // Optional, if MFA enabled
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 3600,
    "user": {
      "id": "uuid",
      "universityId": "2024001234",
      "email": "student@alrasheed.edu.sy",
      "fullName": "Ahmad Al-Mohammad",
      "role": "student",
      "avatar": "https://..."
    }
  }
}
```

#### POST /auth/refresh
Refresh access token using refresh token.

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### POST /auth/logout
Logout and invalidate tokens.

#### GET /auth/me
Get current authenticated user profile.

---

### Course Endpoints

#### GET /courses
Get all available courses with filtering and pagination.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `department` (string): Filter by department code
- `level` (number): Filter by course level (1-5)
- `credits` (number): Filter by credit hours
- `search` (string): Search in course name/code
- `semester` (string): Filter by semester code

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "code": "CS101",
      "nameEn": "Introduction to Programming",
      "nameAr": "مقدمة في البرمجة",
      "credits": 3,
      "lectureHours": 3,
      "labHours": 0,
      "department": {
        "code": "CS",
        "nameEn": "Computer Science"
      },
      "level": 1,
      "prerequisites": [],
      "offerings": [
        {
          "id": "uuid",
          "semester": "2024-FALL",
          "section": "01",
          "instructor": "Dr. John Doe",
          "schedule": [
            {"day": "MON", "startTime": "09:00", "endTime": "10:30"},
            {"day": "WED", "startTime": "09:00", "endTime": "10:30"}
          ],
          "classroom": "Building A, Room 101",
          "enrolledCount": 45,
          "maxCapacity": 50,
          "status": "open"
        }
      ]
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

#### GET /courses/:id
Get detailed information about a specific course.

#### POST /courses/:id/enroll
Enroll in a course.

**Response:**
```json
{
  "success": true,
  "data": {
    "enrollmentId": "uuid",
    "status": "enrolled",
    "message": "Successfully enrolled in CS101"
  }
}
```

#### DELETE /courses/:id/enroll
Drop a course.

#### GET /courses/schedule/:semesterId
Get student's weekly schedule for a semester.

**Response:**
```json
{
  "success": true,
  "data": {
    "semester": "2024-FALL",
    "courses": [
      {
        "code": "CS101",
        "name": "Introduction to Programming",
        "schedule": [
          {
            "day": "MON",
            "startTime": "09:00",
            "endTime": "10:30",
            "location": "Building A, Room 101"
          }
        ]
      }
    ],
    "calendarEvents": []
  }
}
```

---

### Grades & Academic Records

#### GET /grades/transcript
Get unofficial academic transcript.

**Response:**
```json
{
  "success": true,
  "data": {
    "student": {
      "universityId": "2024001234",
      "fullName": "Ahmad Al-Mohammad",
      "program": "Computer Science",
      "enrollmentYear": 2024
    },
    "summary": {
      "cumulativeGPA": 3.75,
      "totalCreditsAttempted": 45,
      "totalCreditsEarned": 42,
      "academicStanding": "Good Standing"
    },
    "semesters": [
      {
        "code": "2024-FALL",
        "gpa": 3.80,
        "credits": 15,
        "courses": [
          {
            "code": "CS101",
            "name": "Introduction to Programming",
            "credits": 3,
            "grade": "A",
            "gradePoints": 4.00
          }
        ]
      }
    ]
  }
}
```

#### GET /grades/gpa
Get current and cumulative GPA.

#### GET /grades/courses/:courseId
Get grades for a specific course.

---

### Announcements

#### GET /announcements
Get announcements with filtering.

**Query Parameters:**
- `category` (string): course, department, program, university, urgent
- `priority` (string): low, normal, high, urgent
- `unread` (boolean): Filter unread only
- `bookmarked` (boolean): Filter bookmarked only

#### POST /announcements/:id/read
Mark announcement as read.

#### POST /announcements/:id/bookmark
Bookmark/unbookmark an announcement.

---

### Attendance

#### GET /attendance
Get attendance records.

**Query Parameters:**
- `courseId` (string): Filter by course
- `semester` (string): Filter by semester

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "course": {
        "code": "CS101",
        "name": "Introduction to Programming"
      },
      "attendanceRate": 92.5,
      "sessions": [
        {
          "date": "2024-01-15",
          "status": "present",
          "checkInTime": "2024-01-15T09:00:00Z"
        }
      ],
      "summary": {
        "present": 18,
        "absent": 1,
        "late": 1,
        "excused": 0,
        "total": 20
      }
    }
  ]
}
```

#### POST /attendance/check-in
Check in to a class using QR code.

**Request:**
```json
{
  "qrCode": "encoded_qr_data",
  "sessionId": "uuid"
}
```

#### POST /attendance/absence-request
Submit absence justification request.

---

### Financial Services

#### GET /finance/invoices
Get all invoices.

#### GET /finance/invoices/:id
Get invoice details.

#### POST /finance/invoices/:id/pay
Initiate payment for an invoice.

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentUrl": "https://payment.gateway.com/...",
    "transactionId": "txn_123456",
    "expiresAt": "2024-01-15T11:00:00Z"
  }
}
```

#### GET /finance/payment-history
Get payment history.

---

### Messaging

#### GET /conversations
Get all conversations.

#### POST /conversations
Create a new conversation.

#### GET /conversations/:id/messages
Get messages in a conversation.

**Query Parameters:**
- `before` (string): Get messages before this timestamp
- `limit` (number): Number of messages (default: 50)

#### POST /conversations/:id/messages
Send a message.

**Request:**
```json
{
  "content": "Hello Professor",
  "attachments": [],
  "replyTo": "uuid" // Optional
}
```

---

### Library

#### GET /library/books
Search library catalog.

**Query Parameters:**
- `search` (string): Search query
- `category` (string): Filter by category
- `available` (boolean): Available copies only

#### POST /library/books/:id/reserve
Reserve a book.

#### GET /library/reservations
Get book reservations.

#### POST /library/rooms/book
Book a study room.

**Request:**
```json
{
  "roomId": "uuid",
  "startTime": "2024-01-15T14:00:00Z",
  "endTime": "2024-01-15T16:00:00Z",
  "purpose": "Group study",
  "groupMembers": ["uuid1", "uuid2"]
}
```

---

### Events

#### GET /events
Get campus events.

**Query Parameters:**
- `category` (string): academic, sports, cultural, social
- `upcoming` (boolean): Upcoming events only

#### POST /events/:id/register
Register for an event.

---

### Notifications

#### GET /notifications
Get user notifications.

**Query Parameters:**
- `unread` (boolean): Unread only
- `type` (string): Filter by type

#### PUT /notifications/:id/read
Mark notification as read.

#### PUT /notifications/read-all
Mark all notifications as read.

---

## 9. Security Checklist & Compliance Guidelines

### Authentication & Authorization

- [ ] **OAuth2/OIDC Implementation**
  - Use Keycloak for centralized authentication
  - Implement PKCE (Proof Key for Code Exchange) for mobile apps
  - Token expiration: Access token (1 hour), Refresh token (7 days)
  - Secure token storage (Keychain for iOS, Keystore for Android)

- [ ] **Multi-Factor Authentication (MFA)**
  - Support TOTP (Time-based One-Time Password)
  - SMS backup option
  - Biometric authentication integration
  - MFA enforcement for sensitive operations

- [ ] **Role-Based Access Control (RBAC)**
  - Define roles: student, teacher, admin, staff
  - Implement permission-based authorization
  - Resource-level access control
  - Audit all access attempts

- [ ] **Session Management**
  - Concurrent session limits
  - Session timeout after inactivity (15 minutes)
  - Force logout on password change
  - Device management (view/revoke sessions)

### Data Protection

- [ ] **Encryption**
  - TLS 1.3 for all API communications
  - AES-256 encryption for sensitive data at rest
  - Encrypted database connections
  - Encrypted backups

- [ ] **PII Protection**
  - Minimize PII collection
  - Anonymize analytics data
  - Data masking in logs
  - Right to erasure implementation

- [ ] **Secure Storage**
  - No sensitive data in localStorage
  - Use secure enclave for biometric data
  - Encrypted local database (SQLCipher)
  - Secure file storage

### API Security

- [ ] **Rate Limiting**
  - 100 requests/minute per user (standard)
  - 1000 requests/minute for critical endpoints
  - IP-based rate limiting
  - Graduated penalties for violations

- [ ] **Input Validation**
  - Validate all input parameters
  - Sanitize user inputs
  - SQL injection prevention (parameterized queries)
  - XSS prevention (output encoding)

- [ ] **Error Handling**
  - Generic error messages (no stack traces)
  - Log detailed errors server-side
  - Consistent error response format
  - No information leakage

### Compliance

- [ ] **FERPA Compliance** (Family Educational Rights and Privacy Act)
  - Student consent for data sharing
  - Parental access controls
  - Directory information opt-out
  - Annual notification of rights

- [ ] **GDPR Compliance** (General Data Protection Regulation)
  - Explicit consent for data processing
  - Data portability (export functionality)
  - Right to be forgotten
  - Data processing agreements
  - Privacy by design

- [ ] **Accessibility (WCAG 2.1 AA)**
  - Screen reader compatibility
  - Keyboard navigation
  - Color contrast ratios (4.5:1 minimum)
  - Text scaling support
  - Alternative text for images

### Audit & Monitoring

- [ ] **Audit Logging**
  - Log all authentication events
  - Log data access and modifications
  - Log administrative actions
  - Immutable audit trail
  - Retention policy (minimum 7 years)

- [ ] **Security Monitoring**
  - Real-time threat detection
  - Anomaly detection
  - Intrusion detection system
  - SIEM integration
  - Alert escalation procedures

- [ ] **Incident Response**
  - Incident response plan
  - Breach notification procedures (72 hours)
  - Forensic capabilities
  - Post-incident review process

### Mobile Security

- [ ] **App Hardening**
  - Code obfuscation
  - Root/jailbreak detection
  - Emulator detection
  - Debugging prevention
  - Certificate pinning

- [ ] **Secure Communication**
  - Certificate pinning
  - HSTS enforcement
  - No cleartext traffic
  - Secure WebSocket connections

### Third-Party Security

- [ ] **Vendor Assessment**
  - Security questionnaires
  - SOC 2 Type II reports review
  - Data processing agreements
  - Regular security audits

- [ ] **API Integration Security**
  - OAuth2 for third-party APIs
  - API key rotation
  - Webhook signature verification
  - Rate limiting for external calls

---

## 10. Testing Strategy

### Unit Testing

**Coverage Target:** 80% minimum

```typescript
// Example: Auth service unit test
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../users/user.service';

describe('AuthService', () => {
  let authService: AuthService;
  let jwtService: JwtService;
  let userService: UserService;

  beforeEach(() => {
    // Setup mocks
    jwtService = {
      sign: jest.fn(),
      verify: jest.fn(),
    } as any;

    userService = {
      findByUniversityId: jest.fn(),
      validatePassword: jest.fn(),
    } as any;

    authService = new AuthService(jwtService, userService);
  });

  describe('validateUser', () => {
    it('should return user without password if credentials are valid', async () => {
      const mockUser = {
        id: 'uuid',
        universityId: '2024001234',
        password: 'hashedPassword',
      };

      userService.findByUniversityId.mockResolvedValue(mockUser);
      userService.validatePassword.mockResolvedValue(true);

      const result = await authService.validateUser(
        '2024001234',
        'correctPassword'
      );

      expect(result).toBeDefined();
      expect(result.password).toBeUndefined();
      expect(userService.findByUniversityId).toHaveBeenCalledWith('2024001234');
    });

    it('should return null if user not found', async () => {
      userService.findByUniversityId.mockResolvedValue(null);

      const result = await authService.validateUser(
        'invalid',
        'password'
      );

      expect(result).toBeNull();
    });
  });
});
```

### Integration Testing

```typescript
// Example: Course enrollment integration test
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { getConnection } from 'typeorm';

describe('Course Enrollment (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    // Login and get auth token
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        universityId: '2024001234',
        password: 'testPassword',
      });

    authToken = loginResponse.body.data.accessToken;
  });

  afterAll(async () => {
    await getConnection().close();
    await app.close();
  });

  describe('POST /courses/:id/enroll', () => {
    it('should enroll student in course successfully', () => {
      return request(app.getHttpServer())
        .post('/courses/course-uuid/enroll')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(201)
        .expect((res) => {
          expect(res.body.success).toBe(true);
          expect(res.body.data.status).toBe('enrolled');
        });
    });

    it('should reject enrollment if prerequisites not met', () => {
      return request(app.getHttpServer())
        .post('/courses/advanced-course-uuid/enroll')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(400)
        .expect((res) => {
          expect(res.body.error.code).toBe('PREREQUISITE_NOT_MET');
        });
    });

    it('should reject enrollment if schedule conflict', () => {
      return request(app.getHttpServer())
        .post('/courses/conflicting-course-uuid/enroll')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(400)
        .expect((res) => {
          expect(res.body.error.code).toBe('SCHEDULE_CONFLICT');
        });
    });
  });
});
```

### E2E Testing (Mobile)

```typescript
// Example: Detox E2E test for login flow
import { device, element, by, expect } from 'detox';

describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should login successfully with valid credentials', async () => {
    // Wait for login screen
    await expect(element(by.id('login-screen'))).toBeVisible();

    // Enter university ID
    await element(by.id('university-id-input')).typeText('2024001234');

    // Enter password
    await element(by.id('password-input')).typeText('testPassword123');

    // Tap login button
    await element(by.id('login-button')).tap();

    // Wait for dashboard
    await expect(element(by.id('dashboard-screen'))).toBeVisible();

    // Verify user is logged in
    await expect(element(by.id('user-greeting'))).toBeVisible();
  });

  it('should show error with invalid credentials', async () => {
    await element(by.id('university-id-input')).typeText('invalid');
    await element(by.id('password-input')).typeText('wrong');
    await element(by.id('login-button')).tap();

    await expect(element(by.id('error-message'))).toBeVisible();
    await expect(element(by.text('Invalid credentials'))).toBeVisible();
  });

  it('should navigate to forgot password screen', async () => {
    await element(by.id('forgot-password-link')).tap();
    await expect(element(by.id('forgot-password-screen'))).toBeVisible();
  });
});
```

### Performance Testing

```yaml
# k6 performance test script
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5m', target: 100 },   // Ramp up to 100 users
    { duration: '10m', target: 100 },  // Stay at 100 users
    { duration: '5m', target: 500 },   // Ramp up to 500 users (peak load)
    { duration: '15m', target: 500 },  // Stay at 500 users
    { duration: '5m', target: 0 },     // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% of requests should complete below 500ms
    http_req_failed: ['rate<0.01'],    // Error rate should be below 1%
  },
};

export default function () {
  // Simulate login
  const loginRes = http.post('https://api.alrasheed.edu.sy/api/v1/auth/login', {
    universityId: '2024001234',
    password: 'testPassword',
  });

  check(loginRes, {
    'login status is 200': (r) => r.status === 200,
  });

  const token = loginRes.json('data.accessToken');
  const headers = { Authorization: `Bearer ${token}` };

  sleep(1);

  // Simulate fetching courses
  const coursesRes = http.get(
    'https://api.alrasheed.edu.sy/api/v1/courses',
    { headers }
  );

  check(coursesRes, {
    'courses status is 200': (r) => r.status === 200,
    'courses load time < 300ms': (r) => r.timings.duration < 300,
  });

  sleep(2);

  // Simulate fetching grades
  const gradesRes = http.get(
    'https://api.alrasheed.edu.sy/api/v1/grades/transcript',
    { headers }
  );

  check(gradesRes, {
    'grades status is 200': (r) => r.status === 200,
  });

  sleep(3);
}
```

---

## 11. CI/CD Pipeline & Deployment

### GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '20'
  EXPO_VERSION: 'latest'

jobs:
  # Backend Tests
  backend-test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
      
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 6379:6379

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
          cache-dependency-path: backend/package-lock.json
      
      - name: Install dependencies
        working-directory: ./backend
        run: npm ci
      
      - name: Run linter
        working-directory: ./backend
        run: npm run lint
      
      - name: Run unit tests
        working-directory: ./backend
        run: npm run test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379
      
      - name: Run integration tests
        working-directory: ./backend
        run: npm run test:e2e
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          directory: ./backend/coverage

  # Mobile Build & Test
  mobile-test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
          cache-dependency-path: apps/mobile/package-lock.json
      
      - name: Install dependencies
        working-directory: ./apps/mobile
        run: npm ci
      
      - name: Install Expo CLI
        run: npm install -g expo-cli
      
      - name: Run linter
        working-directory: ./apps/mobile
        run: npm run lint
      
      - name: Run unit tests
        working-directory: ./apps/mobile
        run: npm run test
      
      - name: Run TypeScript check
        working-directory: ./apps/mobile
        run: npm run type-check

  # Build Mobile Apps
  mobile-build:
    needs: [mobile-test]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
      
      - name: Install dependencies
        working-directory: ./apps/mobile
        run: npm ci
      
      - name: Setup Expo
        uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      
      - name: Build iOS
        working-directory: ./apps/mobile
        run: eas build --platform ios --non-interactive
      
      - name: Build Android
        working-directory: ./apps/mobile
        run: eas build --platform android --non-interactive
      
      - name: Submit to stores
        working-directory: ./apps/mobile
        run: |
          eas submit --platform ios --latest
          eas submit --platform android --latest

  # Deploy Backend
  deploy-backend:
    needs: [backend-test]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v1
      
      - name: Build and push Docker image
        env:
          ECR_REGISTRY: ${{ steps.login-ecr.outputs.registry }}
          ECR_REPOSITORY: al-rasheed-backend
          IMAGE_TAG: ${{ github.sha }}
        run: |
          docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG ./backend
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG
      
      - name: Update ECS service
        run: |
          aws ecs update-service \
            --cluster al-rasheed-cluster \
            --service backend-service \
            --force-new-deployment

  # Deploy to Staging
  deploy-staging:
    needs: [deploy-backend]
    runs-on: ubuntu-latest
    environment: staging
    
    steps:
      - name: Deploy to staging
        run: |
          # Helm chart deployment or other staging deployment logic
          echo "Deploying to staging environment"

  # Production Deployment (Manual Approval Required)
  deploy-production:
    needs: [deploy-staging]
    runs-on: ubuntu-latest
    environment: production
    
    steps:
      - name: Deploy to production
        run: |
          echo "Deploying to production environment"
```

### Docker Configuration

```dockerfile
# backend/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nestjs

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

USER nestjs

EXPOSE 3000

CMD ["node", "dist/main"]
```

```yaml
# backend/docker-compose.yml
version: '3.8'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:postgres@db:5432/alrasheed
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    volumes:
      - ./src:/app/src
      - ./static:/app/static
    command: npm run start:dev

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_DB=alrasheed
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  keycloak:
    image: quay.io/keycloak/keycloak:22.0
    environment:
      - KEYCLOAK_ADMIN=admin
      - KEYCLOAK_ADMIN_PASSWORD=admin
      - KC_DB=postgres
      - KC_DB_URL=jdbc:postgresql://db:5432/keycloak
      - KC_DB_USERNAME=postgres
      - KC_DB_PASSWORD=postgres
    command: start-dev
    ports:
      - "8080:8080"
    depends_on:
      - db

volumes:
  postgres_data:
  redis_data:
```

---

## 12. Scalability Plan

### Horizontal Scaling Strategy

**Database Layer:**
- Read replicas for read-heavy operations (announcements, courses)
- Connection pooling (PgBouncer)
- Database sharding by student ID range (future)
- Query optimization and indexing

**Application Layer:**
- Stateless application servers
- Auto-scaling based on CPU/memory usage
- Load balancing (AWS ALB or NGINX)
- Container orchestration (Kubernetes)

**Cache Layer:**
- Redis cluster for distributed caching
- Cache-aside pattern for frequently accessed data
- TTL-based cache invalidation
- Hot key detection and mitigation

### Peak Load Handling

**Registration Periods:**
- Pre-scale infrastructure 1 week before registration
- Implement queue system for enrollment requests
- Rate limiting per user (5 requests/minute during peak)
- Graceful degradation (disable non-essential features)

**Exam Times:**
- Scale exam delivery infrastructure
- CDN for exam materials
- Offline-first exam taking capability
- Auto-save every 30 seconds

**Cost Estimates for Scaling:**

| Component | Normal Load | Peak Load (3x) |
|-----------|-------------|----------------|
| EC2 Instances (t3.medium) | 2 ($60/mo) | 6 ($180/mo) |
| RDS (db.t3.small) | 1 ($50/mo) | 1 + 2 read replicas ($150/mo) |
| ElastiCache (cache.t3.micro) | 1 ($15/mo) | 1 ($15/mo) |
| Load Balancer | 1 ($20/mo) | 1 ($20/mo) |
| **Total** | **~$145/mo** | **~$365/mo** |

---

## 13. Feature Prioritization Matrix

### MoSCoW Method

#### MUST HAVE (MVP)
- ✅ University SSO authentication
- ✅ Student profile management
- ✅ Digital student ID with QR code
- ✅ Course browsing and schedule
- ✅ Announcement feed with push notifications
- ✅ Basic dashboard
- ✅ Dark/light mode
- ✅ Arabic/English language support
- ✅ Offline course viewing

#### SHOULD HAVE (v1.0)
- Course enrollment and registration
- Grade viewing and GPA calculation
- Attendance tracking with QR check-in
- Assignment deadline tracking
- Exam schedules
- Degree progress tracker
- Transcript viewing
- Absence request submission

#### COULD HAVE (v2.0)
- In-app messaging (student ↔ teacher)
- Fee payment integration
- Library catalog and reservations
- Study room booking
- Event calendar and registration
- Club management
- Campus map
- Support ticket system

#### WON'T HAVE (Future Phases)
- AI study assistant
- AR campus navigation
- Video conferencing integration
- Job board and career services
- Health records and appointments
- Shuttle real-time tracking
- Cafeteria food ordering
- Dormitory management
- Research publication database

---

## 14. User Onboarding Flow

### First-Time User Experience

```
1. Welcome Screen
   └─→ University logo and branding
   └─→ Value proposition
   └─→ "Get Started" button

2. Language Selection
   └─→ العربية | English
   └─→ Persist choice

3. Authentication
   └─→ University ID + Password
   └─→ MFA setup (optional but recommended)
   └─→ Biometric enrollment prompt

4. Permissions Request
   └─→ Push notifications (explain value)
   └─→ Camera (for QR codes)
   └─→ Face ID/Touch ID

5. Profile Setup
   └─→ Verify pre-populated data from SIS
   └─→ Add emergency contact
   └─→ Upload profile photo (optional)

6. Personalization
   └─→ Select favorite courses (pin to dashboard)
   └─→ Notification preferences
   └─→ Theme selection (light/dark/auto)

7. Quick Tutorial
   └─→ Swipe-through feature highlights
   └─→ Interactive tooltips
   └─→ "Skip" option always available

8. Dashboard
   └─→ Welcome message with name
   └─→ Quick action cards
   └─→ "What would you like to do?" suggestions
```

### Tutorial Design Principles

- **Progressive Disclosure:** Show features as needed, not all at once
- **Contextual Help:** Tooltips and help icons throughout the app
- **Video Tutorials:** Short (< 2 min) videos for complex features
- **FAQ Section:** Searchable knowledge base
- **Feedback Mechanism:** Easy way to report issues or suggest features

---

## 15. Next Steps Checklist

### Immediate Actions (Week 1)

- [ ] **Project Setup**
  - [ ] Create GitHub organization and repositories
  - [ ] Set up monorepo with Turborepo
  - [ ] Configure development environments
  - [ ] Set up CI/CD pipelines

- [ ] **Infrastructure**
  - [ ] Provision AWS account and resources
  - [ ] Set up PostgreSQL database
  - [ ] Configure Keycloak for authentication
  - [ ] Set up Redis cache

- [ ] **Design & Branding**
  - [ ] Finalize university logo assets
  - [ ] Create Figma design system with brand colors
  - [ ] Design core screens (login, dashboard, courses)
  - [ ] Create icon set

- [ ] **Team & Planning**
  - [ ] Assign team roles and responsibilities
  - [ ] Set up project management tool (Jira/Linear)
  - [ ] Schedule sprint planning meetings
  - [ ] Define MVP success metrics

### Short-Term (Month 1)

- [ ] Complete authentication flow
- [ ] Implement core dashboard
- [ ] Build course listing and detail screens
- [ ] Set up announcement system
- [ ] Integrate push notifications
- [ ] Begin beta testing with small student group

### Medium-Term (Months 2-3)

- [ ] Complete MVP features
- [ ] Conduct security audit
- [ ] Perform load testing
- [ ] Prepare App Store submissions
- [ ] Train university staff
- [ ] Plan MVP launch event

### Long-Term (Months 4-12)

- [ ] Implement v1.0 features
- [ ] Gather user feedback and iterate
- [ ] Expand to additional platforms (web, tablet)
- [ ] Integrate with more university systems
- [ ] Plan v2.0 feature set

---

## 16. Common Pitfalls & How to Avoid Them

### Higher-Ed Specific Challenges

1. **Legacy System Integration**
   - **Problem:** University SIS/LMS systems often have outdated APIs
   - **Solution:** Build adapter layer, use webhooks where possible, implement robust error handling

2. **Data Privacy Concerns**
   - **Problem:** FERPA/GDPR compliance complexity
   - **Solution:** Privacy by design, minimal data collection, clear consent flows

3. **Peak Load Management**
   - **Problem:** Registration periods cause massive traffic spikes
   - **Solution:** Auto-scaling, queuing systems, graceful degradation

4. **User Adoption**
   - **Problem:** Students may resist downloading another app
   - **Solution:** Make it essential (digital ID, exam access), incentivize usage, excellent UX

5. **Multi-Stakeholder Requirements**
   - **Problem:** IT, administration, faculty, students all have different needs
   - **Solution:** Regular stakeholder meetings, prioritize student experience, phased rollout

6. **Budget Constraints**
   - **Problem:** Limited funding for ongoing maintenance
   - **Solution:** Open-source stack, cloud cost optimization, plan for long-term TCO

7. **Accessibility Compliance**
   - **Problem:** WCAG 2.1 AA requirements often overlooked
   - **Solution:** Accessibility testing from day 1, automated tools, manual testing with assistive tech

---

## Conclusion

This blueprint provides a comprehensive foundation for building the Al Rasheed International Private University for Science & Technology student app. By following these guidelines, your team can create a production-ready, scalable, and secure application that serves thousands of students while maintaining high performance and excellent user experience.

**Key Success Factors:**
1. Start with MVP and iterate based on user feedback
2. Prioritize security and compliance from day one
3. Design for offline-first and low-bandwidth scenarios
4. Invest in comprehensive testing and monitoring
5. Plan for scalability from the beginning
6. Maintain strong communication with university stakeholders
7. Focus on student experience above all else

**Estimated Timeline:**
- MVP: 3 months
- v1.0: 6 months
- v2.0: 9 months
- v3.0: 12 months

**Estimated Budget (First Year):**
- Development Team (3-5 people): $300,000-500,000
- Infrastructure: $2,000-5,000/month
- Third-party Services: $500-1,000/month
- Contingency (20%): $60,000-100,000
- **Total: ~$400,000-650,000**

Good luck with your project! 🚀
