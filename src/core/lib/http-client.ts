import type {
  ApiError,
  ApiResponse,
  QueryParams,
  RequestConfig,
} from '@/core/types/api.types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;

const TokenStorage = {
  getAccessToken: (): string | null => {
    return localStorage.getItem('accessToken');
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem('refreshToken');
  },

  setTokens: (accessToken: string, refreshToken: string): void => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },

  clearTokens: (): void => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

class HttpClient {
  private baseURL: string;
  private timeout: number;
  private isRefreshing = false;
  private refreshSubscribers: Array<(token: string) => void> = [];

  constructor(baseURL: string, timeout: number) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  private buildURL(endpoint: string, params?: QueryParams): string {
    const url = new URL(`${this.baseURL}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  private buildHeaders(config?: RequestConfig): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...config?.headers,
    };

    const token = TokenStorage.getAccessToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  private async handleError(response: Response): Promise<never> {
    let errorData: ApiError;

    try {
      errorData = await response.json();
    } catch {
      errorData = {
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: 'An unexpected error occurred',
          statusCode: response.status,
        },
      };
    }

    if (import.meta.env.DEV) {
      console.error('API Error:', errorData);
    }

    throw errorData;
  }

  private async refreshAccessToken(): Promise<string> {
    const refreshToken = TokenStorage.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error('Refresh token failed');
      }

      const data = await response.json();
      const { accessToken, refreshToken: newRefreshToken } = data.data;

      TokenStorage.setTokens(accessToken, newRefreshToken);

      return accessToken;
    } catch (error) {
      TokenStorage.clearTokens();
      window.dispatchEvent(new CustomEvent('auth:logout'));
      throw error;
    }
  }

  private onRefreshComplete(token: string): void {
    this.refreshSubscribers.forEach((callback) => callback(token));
    this.refreshSubscribers = [];
  }

  private async fetchWithAuth<T>(
    url: string,
    options: RequestInit,
  ): Promise<ApiResponse<T>> {
    let response = await fetch(url, options);

    if (response.status === 401 && !this.isRefreshing) {
      this.isRefreshing = true;

      try {
        const newToken = await this.refreshAccessToken();
        this.onRefreshComplete(newToken);

        const newHeaders = new Headers(options.headers);
        newHeaders.set('Authorization', `Bearer ${newToken}`);

        response = await fetch(url, {
          ...options,
          headers: newHeaders,
        });
      } finally {
        this.isRefreshing = false;
      }
    }

    if (!response.ok) {
      await this.handleError(response);
    }

    return response.json();
  }

  async get<T>(
    endpoint: string,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    const url = this.buildURL(endpoint, config?.params);
    const headers = this.buildHeaders(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config?.timeout || this.timeout,
    );

    try {
      const response = await this.fetchWithAuth<T>(url, {
        method: 'GET',
        headers,
        signal: controller.signal,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
      });

      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async post<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    const url = this.buildURL(endpoint, config?.params);
    const headers = this.buildHeaders(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config?.timeout || this.timeout,
    );

    try {
      const response = await this.fetchWithAuth<T>(url, {
        method: 'POST',
        headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
      });

      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async put<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    const url = this.buildURL(endpoint, config?.params);
    const headers = this.buildHeaders(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config?.timeout || this.timeout,
    );

    try {
      const response = await this.fetchWithAuth<T>(url, {
        method: 'PUT',
        headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
      });

      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async patch<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    const url = this.buildURL(endpoint, config?.params);
    const headers = this.buildHeaders(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config?.timeout || this.timeout,
    );

    try {
      const response = await this.fetchWithAuth<T>(url, {
        method: 'PATCH',
        headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
      });

      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async delete<T>(
    endpoint: string,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> {
    const url = this.buildURL(endpoint, config?.params);
    const headers = this.buildHeaders(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      config?.timeout || this.timeout,
    );

    try {
      const response = await this.fetchWithAuth<T>(url, {
        method: 'DELETE',
        headers,
        signal: controller.signal,
        credentials: config?.withCredentials ? 'include' : 'same-origin',
      });

      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

export const httpClient = new HttpClient(API_BASE_URL, API_TIMEOUT);
export { TokenStorage };
