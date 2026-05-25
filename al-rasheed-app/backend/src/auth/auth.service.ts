import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { User, UserRole, UserStatus } from '../users/entities/user.entity';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: Partial<User>;
}

export interface RegisterDto {
  universityId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  program?: string;
  department?: string;
  enrollmentYear?: number;
}

export interface LoginDto {
  universityIdOrEmail: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(universityIdOrEmail: string, pass: string): Promise<any> {
    const user = await this.userRepository.findOne({
      where: [
        { universityId: universityIdOrEmail },
        { email: universityIdOrEmail },
      ],
      select: ['id', 'universityId', 'email', 'password', 'role', 'status', 'firstName', 'lastName'],
    });

    if (!user || user.status !== UserStatus.ACTIVE) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) {
      return null;
    }

    const { password, ...result } = user;
    return result;
  }

  async login(loginDto: LoginDto): Promise<LoginResponse> {
    const user = await this.validateUser(
      loginDto.universityIdOrEmail,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      universityId: user.universityId,
      email: user.email,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
    });

    // Update last login
    await this.userRepository.update(user.id, {
      lastLoginAt: new Date(),
      refreshToken,
    });

    const { password, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async register(registerDto: RegisterDto): Promise<LoginResponse> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: [
        { universityId: registerDto.universityId },
        { email: registerDto.email },
      ],
    });

    if (existingUser) {
      throw new UnauthorizedException('User already exists');
    }

    // Hash password
    const saltRounds = parseInt(this.configService.get('BCRYPT_ROUNDS', '10'));
    const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

    // Create user
    const user = this.userRepository.create({
      ...registerDto,
      password: hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      language: 'en',
    });

    const savedUser = await this.userRepository.save(user);

    // Generate tokens
    const payload = {
      sub: savedUser.id,
      universityId: savedUser.universityId,
      email: savedUser.email,
      role: savedUser.role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
    });

    // Update refresh token
    await this.userRepository.update(savedUser.id, { refreshToken });

    const { password, ...userWithoutPassword } = savedUser;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async refreshToken(refreshToken: string): Promise<LoginResponse> {
    try {
      const payload = this.jwtService.verify(refreshToken);
      
      const user = await this.userRepository.findOne({
        where: { id: payload.sub },
        select: ['id', 'universityId', 'email', 'role', 'status', 'firstName', 'lastName'],
      });

      if (!user || user.status !== UserStatus.ACTIVE) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const newPayload = {
        sub: user.id,
        universityId: user.universityId,
        email: user.email,
        role: user.role,
      };

      const newAccessToken = this.jwtService.sign(newPayload);
      const newRefreshToken = this.jwtService.sign(newPayload, {
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
      });

      // Update refresh token in database
      await this.userRepository.update(user.id, {
        refreshToken: newRefreshToken,
      });

      const { password, ...userWithoutPassword } = user;

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        user: userWithoutPassword,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      refreshToken: null,
    });
  }

  async getProfile(userId: string): Promise<Partial<User>> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: [
        'id',
        'universityId',
        'email',
        'firstName',
        'lastName',
        'middleName',
        'avatarUrl',
        'role',
        'status',
        'program',
        'department',
        'enrollmentYear',
        'expectedGraduationYear',
        'gpa',
        'academicStanding',
        'phoneNumber',
        'language',
        'notificationsEnabled',
        'notificationPreferences',
        'createdAt',
      ],
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }
}
