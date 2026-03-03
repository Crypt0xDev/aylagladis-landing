import { drinksService, menuService } from '@/core/services';
import type {
  DrinkFilters,
  DrinkItemDTO,
  MenuFilters,
  MenuItemDTO,
} from '@/core/types/api.types';
import { useCallback, useEffect, useState } from 'react';

interface UseMenuItemsOptions {
  filters?: MenuFilters;
  autoFetch?: boolean;
}

interface UseMenuItemsReturn {
  items: MenuItemDTO[];
  isLoading: boolean;
  error: Error | null;
  total: number;
  currentPage: number;
  totalPages: number;
  fetchItems: () => Promise<void>;
  refetch: () => Promise<void>;
}

export function useMenuItems(
  options: UseMenuItemsOptions = {},
): UseMenuItemsReturn {
  const { filters, autoFetch = true } = options;

  const [items, setItems] = useState<MenuItemDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const fetchItems = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await menuService.getMenuItems(filters);

      if (response.success) {
        setItems(response.data);
        setTotal(response.pagination.total);
        setCurrentPage(response.pagination.page);
        setTotalPages(response.pagination.totalPages);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch menu items'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    if (autoFetch) {
      fetchItems();
    }
  }, [autoFetch, fetchItems]);

  return {
    items,
    isLoading,
    error,
    total,
    currentPage,
    totalPages,
    fetchItems,
    refetch: fetchItems,
  };
}

interface UseMenuItemReturn {
  item: MenuItemDTO | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useMenuItem(id: string): UseMenuItemReturn {
  const [item, setItem] = useState<MenuItemDTO | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchItem = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await menuService.getMenuItem(id);

      if (response.success) {
        setItem(response.data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch menu item'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchItem();
    }
  }, [id, fetchItem]);

  return {
    item,
    isLoading,
    error,
    refetch: fetchItem,
  };
}

interface UseDrinksOptions {
  filters?: DrinkFilters;
  autoFetch?: boolean;
}

interface UseDrinksReturn {
  drinks: DrinkItemDTO[];
  isLoading: boolean;
  error: Error | null;
  total: number;
  currentPage: number;
  totalPages: number;
  fetchDrinks: () => Promise<void>;
  refetch: () => Promise<void>;
}

export function useDrinks(options: UseDrinksOptions = {}): UseDrinksReturn {
  const { filters, autoFetch = true } = options;

  const [drinks, setDrinks] = useState<DrinkItemDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const fetchDrinks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await drinksService.getDrinks(filters);

      if (response.success) {
        setDrinks(response.data);
        setTotal(response.pagination.total);
        setCurrentPage(response.pagination.page);
        setTotalPages(response.pagination.totalPages);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch drinks'),
      );
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    if (autoFetch) {
      fetchDrinks();
    }
  }, [autoFetch, fetchDrinks]);

  return {
    drinks,
    isLoading,
    error,
    total,
    currentPage,
    totalPages,
    fetchDrinks,
    refetch: fetchDrinks,
  };
}

interface UseMenuSearchReturn {
  results: MenuItemDTO[];
  isSearching: boolean;
  error: Error | null;
  search: (query: string) => Promise<void>;
  clearResults: () => void;
}

export function useMenuSearch(): UseMenuSearchReturn {
  const [results, setResults] = useState<MenuItemDTO[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    try {
      setIsSearching(true);
      setError(null);

      const response = await menuService.searchMenuItems(query);

      if (response.success) {
        setResults(response.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Search failed'));
    } finally {
      setIsSearching(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    results,
    isSearching,
    error,
    search,
    clearResults,
  };
}
