import type { ApiErrorBody } from './types';

export const DEFAULT_API_BASE_URL = 'http://localhost:8080';
export const REQUEST_TIMEOUT_MS = 10_000;
export const SAFE_ERROR_MESSAGE = 'Katalog trenutno nije dostupan. Pokušajte ponovo.';

export class ApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  const baseUrl = typeof configured === 'string' && configured.trim() !== ''
    ? configured.trim()
    : DEFAULT_API_BASE_URL;

  return baseUrl.replace(/\/+$/, '');
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return typeof value === 'object' && value !== null;
}

function readSafeMessage(body: unknown): string {
  if (!isApiErrorBody(body) || typeof body.message !== 'string') {
    return SAFE_ERROR_MESSAGE;
  }

  const message = body.message.trim();
  const looksSafe = message.length > 0 && message.length <= 160 && !/[<>]/.test(message);
  return looksSafe ? message : SAFE_ERROR_MESSAGE;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

/**
 * Single HTTP entry point. The catalog is public: no credentials and no
 * Authorization header are ever sent (FR-014).
 */
export async function fetchJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const abortFromCaller = () => controller.abort();

  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new ApiError(SAFE_ERROR_MESSAGE);
    }
    signal.addEventListener('abort', abortFromCaller, { once: true });
  }

  try {
    const response = await fetch(`${getApiBaseUrl()}${path}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      signal: controller.signal,
    });

    if (!response.ok) {
      const body = await readJson(response);
      throw new ApiError(readSafeMessage(body), response.status);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(SAFE_ERROR_MESSAGE);
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abortFromCaller);
  }
}
