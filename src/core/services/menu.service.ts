import { httpClient } from '@/core/lib/http-client';
import type {
  ApiResponse,
  DrinkFilters,
  DrinkItemDTO,
  MenuFilters,
  MenuItemDTO,
  PaginatedResponse,
} from '@/core/types/api.types';

export const menuService = {
  async getMenuItems(
    filters?: MenuFilters,
  ): Promise<PaginatedResponse<MenuItemDTO>> {
    return httpClient.get<MenuItemDTO[]>('/menu', {
      params: filters,
    }) as Promise<PaginatedResponse<MenuItemDTO>>;
  },

  async getMenuItem(id: string): Promise<ApiResponse<MenuItemDTO>> {
    return httpClient.get<MenuItemDTO>(`/menu/${id}`);
  },

  async getMenuItemsByCategory(
    category: string,
    filters?: MenuFilters,
  ): Promise<PaginatedResponse<MenuItemDTO>> {
    return httpClient.get<MenuItemDTO[]>(`/menu/category/${category}`, {
      params: filters,
    }) as Promise<PaginatedResponse<MenuItemDTO>>;
  },

  async searchMenuItems(
    query: string,
    filters?: MenuFilters,
  ): Promise<PaginatedResponse<MenuItemDTO>> {
    return httpClient.get<MenuItemDTO[]>('/menu/search', {
      params: { search: query, ...filters },
    }) as Promise<PaginatedResponse<MenuItemDTO>>;
  },

  async getFeaturedMenuItems(): Promise<ApiResponse<MenuItemDTO[]>> {
    return httpClient.get<MenuItemDTO[]>('/menu/featured');
  },
};

export const drinksService = {
  async getDrinks(
    filters?: DrinkFilters,
  ): Promise<PaginatedResponse<DrinkItemDTO>> {
    return httpClient.get<DrinkItemDTO[]>('/drinks', {
      params: filters,
    }) as Promise<PaginatedResponse<DrinkItemDTO>>;
  },

  async getDrink(id: string): Promise<ApiResponse<DrinkItemDTO>> {
    return httpClient.get<DrinkItemDTO>(`/drinks/${id}`);
  },

  async getAlcoholicDrinks(
    filters?: DrinkFilters,
  ): Promise<PaginatedResponse<DrinkItemDTO>> {
    return httpClient.get<DrinkItemDTO[]>('/drinks/alcoholic', {
      params: filters,
    }) as Promise<PaginatedResponse<DrinkItemDTO>>;
  },

  async getNonAlcoholicDrinks(
    filters?: DrinkFilters,
  ): Promise<PaginatedResponse<DrinkItemDTO>> {
    return httpClient.get<DrinkItemDTO[]>('/drinks/non-alcoholic', {
      params: filters,
    }) as Promise<PaginatedResponse<DrinkItemDTO>>;
  },

  async searchDrinks(
    query: string,
    filters?: DrinkFilters,
  ): Promise<PaginatedResponse<DrinkItemDTO>> {
    return httpClient.get<DrinkItemDTO[]>('/drinks/search', {
      params: { search: query, ...filters },
    }) as Promise<PaginatedResponse<DrinkItemDTO>>;
  },
};
