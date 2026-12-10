import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import { formatMoney } from '../../lib/formatMoney';
import styles from './CartSummary.module.css';

type CartSummaryProps = {
  count: number;
  totalValue: number;
  onClear: () => void;
};

export function CartSummary({ count, totalValue, onClear }: CartSummaryProps) {
  return (
    <aside className={styles.summary} aria-labelledby="cart-summary-heading">
      <h2 id="cart-summary-heading" className={styles.heading}>
        Sažetak
      </h2>
      <p className={styles.row}>
        <span>Broj proizvoda</span>
        <strong>{count}</strong>
      </p>
      <p className={styles.totalRow}>
        <span>Ukupno</span>
        <strong>{formatMoney(totalValue)}</strong>
      </p>
      <p className={styles.note}>
        Plaćanje pouzećem pri dostavi. Dostava diljem BiH.
      </p>
      <Link className={styles.continue} to={ROUTES.granolas}>
        Nastavi kupovinu
      </Link>
      <button type="button" className={styles.clear} onClick={onClear}>
        Isprazni košaricu
      </button>
    </aside>
  );
}
