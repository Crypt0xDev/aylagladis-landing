import { httpClient } from '@/core/lib/http-client';
import type {
  ApiResponse,
  PaginatedResponse,
  PromotionDTO,
  QueryParams,
} from '@/core/types/api.types';

export const promotionsService = {
  async getPromotions(
    params?: QueryParams,
  ): Promise<PaginatedResponse<PromotionDTO>> {
    return httpClient.get<PromotionDTO[]>('/promotions', { params }) as Promise<
      PaginatedResponse<PromotionDTO>
    >;
  },

  async getPromotion(id: string): Promise<ApiResponse<PromotionDTO>> {
    return httpClient.get<PromotionDTO>(`/promotions/${id}`);
  },

  async getActivePromotions(): Promise<ApiResponse<PromotionDTO[]>> {
    return httpClient.get<PromotionDTO[]>('/promotions/active');
  },

  async getCurrentPromotions(): Promise<ApiResponse<PromotionDTO[]>> {
    return httpClient.get<PromotionDTO[]>('/promotions/current');
  },
};
