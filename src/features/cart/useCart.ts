import { useContext } from 'react';
import { CartContext } from './CartProvider';
import type { CartContextValue } from './types';

export type { CartItem } from './types';

/** Typed access to the app-level cart. */
export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
