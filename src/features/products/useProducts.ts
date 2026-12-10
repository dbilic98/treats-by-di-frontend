import { useCallback, useEffect, useState } from 'react';
import { ApiError, SAFE_ERROR_MESSAGE } from './api/client';
import { getProducts } from './api/getProducts';
import { mapProducts, type ProductView } from './productView';
import { sortProducts } from '../../lib/sortProducts';

export type ProductsState =
  | { status: 'loading' }
  | { status: 'success'; products: ProductView[] }
  | { status: 'empty' }
  | { status: 'error'; message: string; canRetry: true };

function errorMessage(error: unknown): string {
  return error instanceof ApiError && error.message ? error.message : SAFE_ERROR_MESSAGE;
}

/**
 * Owns the catalog request and the loading/success/empty/error union. An empty
 * API array is `empty`; rows returned but all dropped by validation is `error`.
 */
export function useProducts() {
  const [state, setState] = useState<ProductsState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setState({ status: 'loading' });

    getProducts(controller.signal)
      .then((rows) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!Array.isArray(rows)) {
          setState({ status: 'error', message: SAFE_ERROR_MESSAGE, canRetry: true });
          return;
        }

        const products = sortProducts(mapProducts(rows));

        if (products.length === 0) {
          setState(
            rows.length === 0
              ? { status: 'empty' }
              : { status: 'error', message: SAFE_ERROR_MESSAGE, canRetry: true },
          );
          return;
        }

        setState({ status: 'success', products });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        setState({ status: 'error', message: errorMessage(error), canRetry: true });
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return { state, retry };
}
