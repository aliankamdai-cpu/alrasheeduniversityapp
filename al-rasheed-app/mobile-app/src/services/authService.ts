import { api, ApiResponse } from './api';
import * as SecureStore from 'expo-secure-store';

export interface User {
  id: number;
  university_id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'student' | 'teacher' | 'admin';
  program?: string;
  gpa?: number;
}

export interface LoginDto {
  university_id_or_email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

class AuthService {
  async login(credentials: LoginDto): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    
    // Save tokens securely
    if (response.data.data.access_token) {
      await SecureStore.setItemAsync('accessToken', response.data.data.access_token);
      await SecureStore.setItemAsync('refreshToken', response.data.data.refresh_token);
    }
    
    return response.data.data;
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } finally {
      // Always clear tokens locally
      await SecureStore.deleteItemAsync('accessToken');
      await SecureStore.deleteItemAsync('refreshToken');
    }
  }

  async getProfile(): Promise<User> {
    const response = await api.get<ApiResponse<User>>('/auth/profile');
    return response.data.data;
  }

  async getToken(): Promise<string | null> {
    return await SecureStore.getItemAsync('accessToken');
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getToken();
    return !!token;
  }
}

export const authService = new AuthService();
