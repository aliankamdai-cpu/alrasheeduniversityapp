import { api, ApiResponse, PaginatedResponse } from './api';

export interface User {
  id: string;
  universityId: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  avatarUrl?: string;
  role: 'student' | 'teacher' | 'admin' | 'staff';
  status: 'active' | 'inactive' | 'suspended' | 'graduated';
  program?: string;
  department?: string;
  enrollmentYear?: number;
  expectedGraduationYear?: number;
  gpa?: number;
  academicStanding?: string;
  phoneNumber?: string;
  language: string;
  notificationsEnabled: boolean;
}

export interface LoginDto {
  universityIdOrEmail: string;
  password: string;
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

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

class AuthService {
  private basePath = '/auth';

  async login(credentials: LoginDto): Promise<ApiResponse<AuthResponse>> {
    const response = await api.post<ApiResponse<AuthResponse>>(`${this.basePath}/login`, credentials);
    return response.data;
  }

  async register(userData: RegisterDto): Promise<ApiResponse<AuthResponse>> {
    const response = await api.post<ApiResponse<AuthResponse>>(`${this.basePath}/register`, userData);
    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<AuthResponse>> {
    const response = await api.post<ApiResponse<AuthResponse>>(`${this.basePath}/refresh`, { refreshToken });
    return response.data;
  }

  async logout(): Promise<void> {
    await api.post(`${this.basePath}/logout`);
  }

  async getProfile(): Promise<ApiResponse<User>> {
    const response = await api.get<ApiResponse<User>>(`${this.basePath}/profile`);
    return response.data;
  }

  async updateProfile(profileData: Partial<User>): Promise<ApiResponse<User>> {
    const response = await api.patch<ApiResponse<User>>(`${this.basePath}/profile`, profileData);
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<void>> {
    const response = await api.post<ApiResponse<void>>(`${this.basePath}/change-password`, {
      currentPassword,
      newPassword,
    });
    return response.data;
  }

  async enableTwoFactor(): Promise<ApiResponse<{ secret: string; qrCode: string }>> {
    const response = await api.post<ApiResponse<{ secret: string; qrCode: string }>>(`${this.basePath}/2fa/enable`);
    return response.data;
  }

  async verifyTwoFactor(code: string): Promise<ApiResponse<void>> {
    const response = await api.post<ApiResponse<void>>(`${this.basePath}/2fa/verify`, { code });
    return response.data;
  }

  async disableTwoFactor(code: string): Promise<ApiResponse<void>> {
    const response = await api.post<ApiResponse<void>>(`${this.basePath}/2fa/disable`, { code });
    return response.data;
  }
}

export const authService = new AuthService();
