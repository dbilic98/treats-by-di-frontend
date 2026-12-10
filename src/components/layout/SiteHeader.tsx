import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../features/cart/useCart';
import { ROUTES } from '../../app/router/routes';
import styles from './SiteHeader.module.css';

function cartLabel(count: number): string {
  return count === 1 ? 'Košarica, 1 proizvod' : `Košarica, ${count} proizvoda`;
}

const NAV_ITEMS = [
  { to: ROUTES.home, label: 'Naslovnica', end: true },
  { to: ROUTES.granolas, label: 'Granole', end: false },
  { to: ROUTES.recipes, label: 'Recepti', end: false },
  { to: ROUTES.about, label: 'O nama', end: false },
] as const;

export function SiteHeader() {
  const { count } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.announcement}>
        <ul className={styles.announcementList}>
          <li>Domaća proizvodnja</li>
          <li>Plaćanje pouzećem</li>
          <li>Dostava diljem BiH</li>
        </ul>
      </div>

      <div className={styles.bar}>
        <Link className={styles.brand} to={ROUTES.home} aria-label="Treats by DI — početna">
          <svg
            className={styles.brandMark}
            viewBox="0 0 48 48"
            width="40"
            height="40"
            aria-hidden="true"
          >
            <path
              d="M24 41c0-11 5-20 15-25-2 12-7 21-15 25Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M24 41C24 30 19 21 9 16c2 12 7 21 15 25Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M24 41V25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className={styles.wordmark}>
            Treats <span className={styles.wordmarkBy}>by</span> DI
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Glavna navigacija">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link className={styles.iconButton} to={ROUTES.cart} aria-label={cartLabel(count)}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path
                d="M5 8h14l-1.2 11.2a1.6 1.6 0 0 1-1.6 1.4H7.8a1.6 1.6 0 0 1-1.6-1.4L5 8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9 8V6.6a3 3 0 0 1 6 0V8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span className={styles.cartCount} aria-hidden="true">
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
