import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import { PLACEHOLDER_IMAGE } from '../../features/products/productImage';
import { formatMoney } from '../../lib/formatMoney';
import type { CartItem } from '../../features/cart/types';
import { QuantityStepper } from '../products/QuantityStepper';
import styles from './CartLine.module.css';

type CartLineProps = {
  item: CartItem;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
};

export function CartLine({ item, onQuantityChange, onRemove }: CartLineProps) {
  const [imageSrc, setImageSrc] = useState(item.imageUrl);

  return (
    <li className={styles.item}>
      <Link className={styles.media} to={`${ROUTES.granolas}#proizvod-${item.id}`}>
        <img
          className={styles.image}
          src={imageSrc}
          alt=""
          width={96}
          height={96}
          loading="lazy"
          onError={() => {
            if (imageSrc !== PLACEHOLDER_IMAGE) {
              setImageSrc(PLACEHOLDER_IMAGE);
            }
          }}
        />
      </Link>

      <div className={styles.body}>
        <h2 className={styles.name}>{item.name}</h2>
        <p className={styles.meta}>
          {item.weightLabel} · {item.priceLabel} / kom
        </p>
        <div className={styles.controls}>
          <QuantityStepper
            value={item.quantity}
            min={0}
            onChange={(next) => onQuantityChange(item.id, next)}
            label={item.name}
          />
          <button
            type="button"
            className={styles.remove}
            onClick={() => onRemove(item.id)}
          >
            Ukloni
          </button>
        </div>
      </div>

      <p className={styles.lineTotal}>{formatMoney(item.priceValue * item.quantity)}</p>
    </li>
  );
}
