import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import { useProducts } from '../../features/products/useProducts';
import { EmptyState } from '../feedback/EmptyState';
import { ErrorState } from '../feedback/ErrorState';
import { LoadingState } from '../feedback/LoadingState';
import { ProductPreviewCard } from './ProductPreviewCard';
import styles from './GranolaPreview.module.css';

const PREVIEW_LIMIT = 3;

/** Homepage introduction: up to three granolas, no prices or descriptions. */
export function GranolaPreview() {
  const { state, retry } = useProducts();

  return (
    <section className={styles.section} aria-labelledby="preview-heading">
      <div className={styles.inner}>
        <div className={styles.headingBlock}>
          <p className={styles.eyebrow}>Naša ponuda</p>
          <h2 id="preview-heading" className={styles.heading}>
            Granole za dobar početak dana
          </h2>
          <p className={styles.subtitle}>
            Nekoliko naših trenutnih kombinacija. Cijelu ponudu i cijene pogledajte na
            stranici granola.
          </p>
        </div>

        {state.status === 'loading' && <LoadingState />}

        {state.status === 'empty' && <EmptyState />}

        {state.status === 'error' && <ErrorState message={state.message} onRetry={retry} />}

        {state.status === 'success' && (
          <>
            <ul className={styles.grid} aria-label="Istaknute granole">
              {state.products.slice(0, PREVIEW_LIMIT).map((product) => (
                <li key={product.id}>
                  <ProductPreviewCard product={product} />
                </li>
              ))}
            </ul>
            <div className={styles.more}>
              <Link className={styles.moreLink} to={ROUTES.granolas}>
                Pogledaj sve granole
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
