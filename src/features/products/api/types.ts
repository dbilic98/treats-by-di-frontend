/** Catalog item as returned by `GET /api/v1/products`. */
export type ProductDto = {
  id: number;
  name: string;
  description: string;
  price: number;
  packageWeight: number;
  available: boolean;
};

/** Standard backend error body. Only `message` is used for user-facing copy. */
export type ApiErrorBody = {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  path?: string;
  errors?: unknown[];
};
