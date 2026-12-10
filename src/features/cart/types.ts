import type { ProductView } from '../products/productView';

export type CartItem = {
  id: number;
  name: string;
  priceValue: number;
  priceLabel: string;
  weightLabel: string;
  imageUrl: string;
  quantity: number;
};

export type CartContextValue = {
  items: CartItem[];
  addItem: (product: ProductView, quantity?: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clear: () => void;
  count: number;
  totalValue: number;
};
