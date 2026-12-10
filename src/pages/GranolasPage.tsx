import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../app/router/routes';
import pageStyles from '../app/styles/page.module.css';
import { useCart } from '../features/cart/useCart';
import type { ProductView } from '../features/products/productView';
import { useProducts } from '../features/products/useProducts';
import { normalizeText } from '../lib/normalizeText';
import { EmptyState } from '../components/feedback/EmptyState';
import { ErrorState } from '../components/feedback/ErrorState';
import { LoadingState } from '../components/feedback/LoadingState';
import { GranolaSearch } from '../components/products/GranolaSearch';
import { ProductCard } from '../components/products/ProductCard';
import styles from './GranolasPage.module.css';

const HASH_PREFIX = '#proizvod-';

export function GranolasPage() {
  const { state, retry } = useProducts();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const [highlightedId, setHighlightedId] = useState<number | null>(null);

  const normalizedQuery = normalizeText(query);
  const products = state.status === 'success' ? state.products : [];
  const visibleProducts =
    normalizedQuery === ''
      ? products
      : products.filter((product) =>
          normalizeText(`${product.name} ${product.description}`).includes(normalizedQuery),
        );

  useEffect(() => {
    if (state.status !== 'success' || !hash.startsWith(HASH_PREFIX)) {
      return;
    }

    const id = Number(hash.slice(HASH_PREFIX.length));

    if (!Number.isInteger(id)) {
      return;
    }

    const target = document.getElementById(`proizvod-${id}`);

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    setHighlightedId(id);

    const timeout = window.setTimeout(() => setHighlightedId(null), 2200);

    return () => window.clearTimeout(timeout);
  }, [hash, state.status]);

  const handleAdd = (product: ProductView, quantity: number) => {
    addItem(product, quantity);
    navigate(ROUTES.cart);
  };

  return (
    <section className={pageStyles.page} aria-labelledby="granolas-heading">
      <div className={pageStyles.inner}>
        <header className={pageStyles.header}>
          <p className={pageStyles.eyebrow}>Ponuda</p>
          <h1 id="granolas-heading" className={pageStyles.heading}>
            Granole
          </h1>
          <p className={pageStyles.lead}>
            Sve dostupne granole s opisom, cijenom i odabirom količine. Odaberite
            željenu količinu i dodajte proizvod u košaricu.
          </p>
        </header>

        {state.status === 'loading' && <LoadingState />}
        {state.status === 'empty' && <EmptyState />}
        {state.status === 'error' && <ErrorState message={state.message} onRetry={retry} />}

        {state.status === 'success' && (
          <>
            <GranolaSearch
              query={query}
              onQueryChange={setQuery}
              onClear={() => setQuery('')}
              totalCount={products.length}
              visibleCount={visibleProducts.length}
            />

            {visibleProducts.length > 0 && (
              <ul className={pageStyles.grid} aria-label="Dostupne granole">
                {visibleProducts.map((product) => (
                  <li
                    key={product.id}
                    id={`proizvod-${product.id}`}
                    className={highlightedId === product.id ? styles.highlight : undefined}
                  >
                    <ProductCard product={product} onAddToCart={handleAdd} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
