export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
  timestamp?: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
    statusCode: number;
  };
  timestamp?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'manager' | 'user' | 'guest';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ResetPasswordRequest {
  email: string;
}

export interface ResetPasswordConfirm {
  token: string;
  newPassword: string;
}

export interface MenuItemDTO {
  id: string;
  name: Record<string, string>; // { es: "", en: "" }
  description: Record<string, string>;
  price: number;
  currency: string;
  image: string;
  rating: number;
  category: string;
  isAvailable: boolean;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DrinkItemDTO {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  currency: string;
  image: string;
  rating: number;
  isAlcoholic: boolean;
  temperature: 'hot' | 'cold' | 'both';
  createdAt: string;
  updatedAt: string;
}

export interface PromotionDTO {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  discount?: string;
  validFrom: string;
  validUntil: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessageDTO {
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject?: string;
}

export interface ReservationDTO {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface MenuFilters extends QueryParams {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  isAvailable?: boolean;
  minRating?: number;
}

export interface DrinkFilters extends QueryParams {
  isAlcoholic?: boolean;
  temperature?: 'hot' | 'cold' | 'both';
  minPrice?: number;
  maxPrice?: number;
}

export interface RequestConfig {
  headers?: Record<string, string>;
  params?: QueryParams;
  timeout?: number;
  withCredentials?: boolean;
}

export interface WebhookEvent {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
