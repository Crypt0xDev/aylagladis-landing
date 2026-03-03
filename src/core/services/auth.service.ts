import { httpClient, TokenStorage } from '@/core/lib/http-client';
import type {
  ApiResponse,
  AuthTokens,
  LoginCredentials,
  RefreshTokenRequest,
  RegisterData,
  ResetPasswordConfirm,
  ResetPasswordRequest,
  User,
} from '@/core/types/api.types';

interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

interface RegisterResponse {
  user: User;
  tokens: AuthTokens;
}

interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export const authService = {
  async login(
    credentials: LoginCredentials,
  ): Promise<ApiResponse<LoginResponse>> {
    const response = await httpClient.post<LoginResponse>(
      '/auth/login',
      credentials,
    );

    if (response.success && response.data.tokens) {
      const { accessToken, refreshToken } = response.data.tokens;
      TokenStorage.setTokens(accessToken, refreshToken);
    }

    return response;
  },

  async register(data: RegisterData): Promise<ApiResponse<RegisterResponse>> {
    const response = await httpClient.post<RegisterResponse>(
      '/auth/register',
      data,
    );

    if (response.success && response.data.tokens) {
      const { accessToken, refreshToken } = response.data.tokens;
      TokenStorage.setTokens(accessToken, refreshToken);
    }

    return response;
  },

  async logout(): Promise<void> {
    try {
      const refreshToken = TokenStorage.getRefreshToken();

      if (refreshToken) {
        await httpClient.post('/auth/logout', { refreshToken });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      TokenStorage.clearTokens();
    }
  },

  async refreshToken(): Promise<ApiResponse<RefreshResponse>> {
    const refreshToken = TokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await httpClient.post<
      RefreshResponse,
      RefreshTokenRequest
    >('/auth/refresh', { refreshToken });

    if (response.success) {
      const { accessToken, refreshToken: newRefreshToken } = response.data;
      TokenStorage.setTokens(accessToken, newRefreshToken);
    }

    return response;
  },

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return httpClient.get<User>('/auth/me');
  },

  async verifyToken(): Promise<boolean> {
    try {
      const token = TokenStorage.getAccessToken();
      if (!token) return false;

      await httpClient.get<{ valid: boolean }>('/auth/verify');
      return true;
    } catch {
      return false;
    }
  },

  async requestPasswordReset(
    data: ResetPasswordRequest,
  ): Promise<ApiResponse<{ message: string }>> {
    return httpClient.post('/auth/password/reset-request', data);
  },

  async confirmPasswordReset(
    data: ResetPasswordConfirm,
  ): Promise<ApiResponse<{ message: string }>> {
    return httpClient.post('/auth/password/reset-confirm', data);
  },

  async changePassword(
    oldPassword: string,
    newPassword: string,
  ): Promise<ApiResponse<{ message: string }>> {
    return httpClient.post('/auth/password/change', {
      oldPassword,
      newPassword,
    });
  },
};
