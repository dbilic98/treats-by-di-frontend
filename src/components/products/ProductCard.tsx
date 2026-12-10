import { useState } from 'react';
import { PLACEHOLDER_IMAGE } from '../../features/products/productImage';
import type { ProductView } from '../../features/products/productView';
import { QuantityStepper } from './QuantityStepper';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: ProductView;
  onAddToCart?: (product: ProductView, quantity: number) => void;
};

/** Full offer card: photo, name, description, weight, price, quantity and add. */
export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imageSrc, setImageSrc] = useState(product.imageUrl);
  const [quantity, setQuantity] = useState(1);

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

      <div className={styles.body}>
        <h2 className={styles.name} tabIndex={-1}>{product.name}</h2>
        <p className={styles.description}>{product.description}</p>
        <p className={styles.meta}>
          <span className={styles.weight}>{product.weightLabel}</span>
          <span className={styles.price}>{product.priceLabel}</span>
        </p>

        <div className={styles.actions}>
          <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
          <button
            type="button"
            className={styles.add}
            onClick={() => onAddToCart?.(product, quantity)}
          >
            Dodaj u košaricu
          </button>
        </div>
      </div>
    </article>
  );
}
