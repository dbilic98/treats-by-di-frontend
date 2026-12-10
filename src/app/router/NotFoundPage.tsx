import { Link } from 'react-router-dom';
import { ROUTES } from './routes';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.page} aria-labelledby="not-found-heading">
      <p className={styles.eyebrow}>404</p>
      <h1 id="not-found-heading" className={styles.heading}>
        Stranica nije pronađena
      </h1>
      <p className={styles.lead}>
        Adresa koju ste otvorili ne postoji ili je promijenjena. Nastavite od
        naslovnice ili pogledajte cijelu ponudu granola.
      </p>
      <div className={styles.actions}>
        <Link className={styles.primary} to={ROUTES.home}>
          Natrag na naslovnicu
        </Link>
        <Link className={styles.secondary} to={ROUTES.granolas}>
          Pogledaj granole
        </Link>
      </div>
    </section>
  );
}
