import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsEnum, MinLength } from 'class-validator';

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
  STAFF = 'staff',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  GRADUATED = 'graduated',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @IsNotEmpty()
  universityId: string; // Student/Staff ID number

  @Column()
  @IsEmail()
  email: string;

  @Column({ select: false })
  @Exclude()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @Column()
  @IsNotEmpty()
  firstName: string;

  @Column()
  @IsNotEmpty()
  lastName: string;

  @Column({ nullable: true })
  @IsOptional()
  middleName?: string;

  @Column({ nullable: true })
  @IsOptional()
  avatarUrl?: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.STUDENT })
  @IsEnum(UserRole)
  role: UserRole;

  @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ACTIVE })
  @IsEnum(UserStatus)
  status: UserStatus;

  // Student-specific fields
  @Column({ nullable: true })
  @IsOptional()
  program?: string; // e.g., "Computer Science"

  @Column({ nullable: true })
  @IsOptional()
  department?: string;

  @Column({ nullable: true })
  @IsOptional()
  enrollmentYear?: number;

  @Column({ nullable: true })
  @IsOptional()
  expectedGraduationYear?: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  @IsOptional()
  gpa?: number;

  @Column({ nullable: true })
  @IsOptional()
  academicStanding?: string; // e.g., "Good Standing", "Probation"

  // Contact information
  @Column({ nullable: true })
  @IsOptional()
  phoneNumber?: string;

  @Column({ nullable: true })
  @IsOptional()
  emergencyContactName?: string;

  @Column({ nullable: true })
  @IsOptional()
  emergencyContactPhone?: string;

  @Column({ nullable: true })
  @IsOptional()
  address?: string;

  @Column({ nullable: true })
  @IsOptional()
  dateOfBirth?: Date;

  @Column({ nullable: true })
  @IsOptional()
  gender?: string;

  @Column({ nullable: true })
  @IsOptional()
  nationality?: string;

  // Preferences
  @Column({ default: 'en' })
  language: string; // 'en' or 'ar'

  @Column({ default: true })
  notificationsEnabled: boolean;

  @Column({ type: 'jsonb', nullable: true })
  notificationPreferences?: Record<string, boolean>;

  // Security
  @Column({ nullable: true })
  @Exclude()
  refreshToken?: string;

  @Column({ nullable: true })
  @Exclude()
  twoFactorSecret?: string;

  @Column({ default: false })
  twoFactorEnabled: boolean;

  @Column({ type: 'timestamp', nullable: true })
  @Exclude()
  lastLoginAt?: Date;

  @Column({ type: 'jsonb', nullable: true })
  loginHistory?: Array<{
    timestamp: Date;
    ipAddress: string;
    userAgent: string;
    success: boolean;
  }>;

  // Timestamps
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt?: Date; // Soft delete

  // Relations
  @ManyToMany(() => Course, course => course.students)
  courses: Course[];

  // Methods
  get fullName(): string {
    return `${this.firstName} ${this.middleName || ''} ${this.lastName}`.trim();
  }

  get isStudent(): boolean {
    return this.role === UserRole.STUDENT;
  }

  get isTeacher(): boolean {
    return this.role === UserRole.TEACHER;
  }

  get isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }
}

// Forward reference - will be defined in courses module
class Course {}
