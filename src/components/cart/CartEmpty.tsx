import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import styles from './CartEmpty.module.css';

export function CartEmpty() {
  return (
    <div className={styles.empty}>
      <p className={styles.text}>Vaša je košarica prazna.</p>
      <p className={styles.text}>
        Dodajte granole u košaricu i odabrana količina pojavit će se ovdje.
      </p>
      <Link className={styles.cta} to={ROUTES.granolas}>
        Pogledaj granole
      </Link>
    </div>
  );
}
