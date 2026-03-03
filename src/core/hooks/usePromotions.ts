import { promotionsService } from '@/core/services';
import type { PromotionDTO, QueryParams } from '@/core/types/api.types';
import { useCallback, useEffect, useState } from 'react';

interface UsePromotionsOptions {
  params?: QueryParams;
  autoFetch?: boolean;
  activeOnly?: boolean;
}

interface UsePromotionsReturn {
  promotions: PromotionDTO[];
  isLoading: boolean;
  error: Error | null;
  total: number;
  fetchPromotions: () => Promise<void>;
  refetch: () => Promise<void>;
}

export function usePromotions(
  options: UsePromotionsOptions = {},
): UsePromotionsReturn {
  const { params, autoFetch = true, activeOnly = false } = options;

  const [promotions, setPromotions] = useState<PromotionDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [total, setTotal] = useState(0);

  const fetchPromotions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = activeOnly
        ? await promotionsService.getActivePromotions()
        : await promotionsService.getPromotions(params);

      if (response.success) {
        if ('pagination' in response) {
          setPromotions(response.data);
          setTotal(response.pagination.total);
        } else {
          setPromotions(response.data);
          setTotal(response.data.length);
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch promotions'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [params, activeOnly]);

  useEffect(() => {
    if (autoFetch) {
      fetchPromotions();
    }
  }, [autoFetch, fetchPromotions]);

  return {
    promotions,
    isLoading,
    error,
    total,
    fetchPromotions,
    refetch: fetchPromotions,
  };
}

interface UsePromotionReturn {
  promotion: PromotionDTO | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function usePromotion(id: string): UsePromotionReturn {
  const [promotion, setPromotion] = useState<PromotionDTO | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchPromotion = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await promotionsService.getPromotion(id);

      if (response.success) {
        setPromotion(response.data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch promotion'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchPromotion();
    }
  }, [id, fetchPromotion]);

  return {
    promotion,
    isLoading,
    error,
    refetch: fetchPromotion,
  };
}

interface UseCurrentPromotionsReturn {
  promotions: PromotionDTO[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useCurrentPromotions(): UseCurrentPromotionsReturn {
  const [promotions, setPromotions] = useState<PromotionDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchCurrentPromotions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await promotionsService.getCurrentPromotions();

      if (response.success) {
        setPromotions(response.data);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error('Failed to fetch current promotions'),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentPromotions();
  }, [fetchCurrentPromotions]);

  return {
    promotions,
    isLoading,
    error,
    refetch: fetchCurrentPromotions,
  };
}
