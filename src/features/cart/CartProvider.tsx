import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { ProductView } from '../products/productView';
import { clampQuantity, readCart, writeCart } from './cartStorage';
import type { CartContextValue, CartItem } from './types';

export const CartContext = createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: ReactNode;
};

/** App-level cart shared by the header, product cards and the cart page. */
export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(() => readCart());

  useEffect(() => {
    writeCart(items);
  }, [items]);

  const addItem = useCallback((product: ProductView, quantity: number = 1) => {
    const amount = clampQuantity(quantity);

    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: clampQuantity(item.quantity + amount) }
            : item,
        );
      }

      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          priceValue: product.priceValue,
          priceLabel: product.priceLabel,
          weightLabel: product.weightLabel,
          imageUrl: product.imageUrl,
          quantity: amount,
        },
      ];
    });
  }, []);

  const setQuantity = useCallback((id: number, quantity: number) => {
    setItems((current) => {
      if (!Number.isFinite(quantity) || quantity <= 0) {
        return current.filter((item) => item.id !== id);
      }

      const next = clampQuantity(quantity);

      return current.map((item) =>
        item.id === id ? { ...item, quantity: next } : item,
      );
    });
  }, []);

  const removeItem = useCallback((id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce((sum, item) => sum + item.priceValue * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, setQuantity, removeItem, clear, count, totalValue }}
    >
      {children}
    </CartContext.Provider>
  );
}
