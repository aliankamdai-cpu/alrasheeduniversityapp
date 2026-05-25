import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule } from '@nestjs/throttler';
import * as redisStore from 'cache-manager-redis-store';

// Feature modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CoursesModule } from './courses/courses.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { AttendanceModule } from './attendance/attendance.module';
import { ExamsModule } from './exams/exams.module';
import { FinanceModule } from './finance/finance.module';
import { MessagingModule } from './messaging/messaging.module';
import { LibraryModule } from './library/library.module';
import { CampusModule } from './campus/campus.module';
import { CareerModule } from './career/career.module';
import { HealthModule } from './health/health.module';
import { TransportationModule } from './transportation/transportation.module';
import { AdminModule } from './admin/admin.module';

// Gateway
import { GatewayModule } from './gateway/gateway.module';

// Database entities
import { User } from './users/entities/user.entity';
import { Course } from './courses/entities/course.entity';
import { Announcement } from './announcements/entities/announcement.entity';
import { AttendanceRecord } from './attendance/entities/attendance-record.entity';
import { Exam } from './exams/entities/exam.entity';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USERNAME || 'alrasheed',
      password: process.env.DB_PASSWORD || 'secure_password',
      database: process.env.DB_NAME || 'al_rasheed_university',
      entities: [
        User,
        Course,
        Announcement,
        AttendanceRecord,
        Exam,
        // Add more entities as they are created
      ],
      synchronize: process.env.NODE_ENV === 'development',
      logging: process.env.NODE_ENV === 'development',
      migrationsRun: true,
      migrationsTableName: 'migrations',
    }),

    // Cache (Redis)
    CacheModule.register({
      store: redisStore,
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT, 10) || 6379,
      password: process.env.REDIS_PASSWORD,
      ttl: 300, // 5 minutes default
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.RATE_LIMIT_TTL, 10) || 60,
        limit: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
      },
    ]),

    // Feature modules
    AuthModule,
    UsersModule,
    CoursesModule,
    AnnouncementsModule,
    AttendanceModule,
    ExamsModule,
    FinanceModule,
    MessagingModule,
    LibraryModule,
    CampusModule,
    CareerModule,
    HealthModule,
    TransportationModule,
    AdminModule,
    GatewayModule,
  ],
})
export class AppModule {}
