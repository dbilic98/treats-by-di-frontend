import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import { PLACEHOLDER_IMAGE } from '../../features/products/productImage';
import type { ProductView } from '../../features/products/productView';
import styles from './ProductPreviewCard.module.css';

type ProductPreviewCardProps = {
  product: ProductView;
};

/** Homepage preview card: photo, name, weight and "Buy now" only. */
export function ProductPreviewCard({ product }: ProductPreviewCardProps) {
  const [imageSrc, setImageSrc] = useState(product.imageUrl);

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          className={styles.image}
          src={imageSrc}
          alt={product.imageAlt}
          width={400}
          height={400}
          loading="lazy"
          onError={() => {
            if (imageSrc !== PLACEHOLDER_IMAGE) {
              setImageSrc(PLACEHOLDER_IMAGE);
            }
          }}
        />
      </div>

      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.weight}>{product.weightLabel}</p>
      <Link
        className={styles.buy}
        to={`${ROUTES.granolas}#proizvod-${product.id}`}
        aria-label={`Kupi odmah: ${product.name}`}
      >
        Kupi odmah
      </Link>
    </article>
  );
}
