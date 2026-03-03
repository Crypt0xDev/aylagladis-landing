import { ThemeProvider, useTheme } from '@/core/contexts/ThemeContext';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('useTheme Hook', () => {
  it('provides theme context', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    expect(result.current.theme).toBeDefined();
    expect(['light', 'dark']).toContain(result.current.theme);
  });

  it('toggles theme', async () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    const initialTheme = result.current.theme;

    result.current.toggleTheme();

    await waitFor(() => {
      expect(result.current.theme).not.toBe(initialTheme);
    });
  });

  it('sets specific theme', async () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    result.current.setTheme('dark');

    await waitFor(() => {
      expect(result.current.theme).toBe('dark');
    });
  });
});
