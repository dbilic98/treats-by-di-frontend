import { afterEach, describe, expect, it, vi } from 'vitest';
import { getProducts } from './getProducts';

describe('getProducts', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('calls the public catalog endpoint without credentials or Authorization', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [],
    } as Response);

    await getProducts();

    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://localhost:8080/api/v1/products');
    expect(init?.method).toBe('GET');
    expect(init?.credentials).toBe('omit');
    expect(init?.headers).toEqual({ Accept: 'application/json' });
    expect(JSON.stringify(init)).not.toMatch(/authorization|token/i);
  });

  it('surfaces a short backend message as the API error message', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Katalog nije dostupan' }),
    } as Response);

    await expect(getProducts()).rejects.toThrow('Katalog nije dostupan');
  });
});
