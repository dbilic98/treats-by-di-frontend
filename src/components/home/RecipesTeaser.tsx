import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import styles from './RecipesTeaser.module.css';

/** Homepage teaser only; the recipes themselves live on `/recepti`. */
export function RecipesTeaser() {
  return (
    <section className={styles.section} aria-labelledby="recipes-teaser-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Recepti</p>
          <h2 id="recipes-teaser-heading" className={styles.heading}>
            Ideje za doručak
          </h2>
          <p className={styles.lead}>
            Otkrijte jednostavne načine da uživate u granoli — od hrskavog doručka do
            brzog međuobroka.
          </p>
          <Link className={styles.cta} to={ROUTES.recipes}>
            Pogledaj recepte
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M4 12h15m-6-6 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className={styles.media}>
          <img
            src="/images/breakfast-granola.svg"
            alt=""
            width={720}
            height={540}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
