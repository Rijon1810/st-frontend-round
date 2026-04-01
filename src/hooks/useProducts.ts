import { useReducer, useEffect, useCallback, useRef } from "react";
import { api } from "../services/api";
import type { Product } from "../types/product";
import { ITEMS_PER_PAGE } from "../constants";

const MAX_ATTEMPTS = 3;

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  total: number;
  refetch: () => void;
}

interface FetchState {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  total: number;
}

type FetchAction =
  | { type: "FETCH_START" }
  | {
      type: "FETCH_SUCCESS";
      products: Product[];
      totalPages: number;
      total: number;
    }
  | { type: "FETCH_ERROR"; error: string };

// reducer and state management for fetching products with retries and backoff

const initialState: FetchState = {
  products: [],
  loading: true,
  error: null,
  totalPages: 1,
  total: 0,
};

function fetchReducer(state: FetchState, action: FetchAction): FetchState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        products: action.products,
        totalPages: action.totalPages,
        total: action.total,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.error };
  }
}

const backoffDelay = (attempt: number) =>
  new Promise<void>((r) => setTimeout(r, 2 ** (attempt - 1) * 1000));


/**
 Fetches a page of products with automatic exponential-backoff retries.
 
 - Up to MAX_ATTEMPTS total attempts per fetch
 - Stale fetches are ignored via a monotonic fetchId ref
 - Backoff: attempt 1 → 1 s, attempt 2 → 2 s
 */
export function useProducts(
  page: number,
  category: string,
  search: string,
): UseProductsResult {
  const [state, dispatch] = useReducer(fetchReducer, initialState);
  const fetchIdRef = useRef(0);

  const fetchProducts = useCallback(async () => {
    const currentFetchId = ++fetchIdRef.current;
    dispatch({ type: "FETCH_START" });

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      if (currentFetchId !== fetchIdRef.current) return;

      if (attempt > 0) {
        await backoffDelay(attempt);
        if (currentFetchId !== fetchIdRef.current) return;
      }

      try {
        const res = await api.fetchProducts({
          page,
          limit: ITEMS_PER_PAGE,
          category: category || undefined,
          search: search || undefined,
        });

        if (currentFetchId !== fetchIdRef.current) return;

        dispatch({
          type: "FETCH_SUCCESS",
          products: res.data,
          totalPages: res.totalPages,
          total: res.total,
        });
        return;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error("Unknown error");
      }
    }

    if (currentFetchId !== fetchIdRef.current) return;
    dispatch({
      type: "FETCH_ERROR",
      error:
        lastError?.message ?? "Failed to fetch products. Please try again.",
    });
  }, [page, category, search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { ...state, refetch: fetchProducts };
}
