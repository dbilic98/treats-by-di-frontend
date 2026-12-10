import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routes';
import { approvedHeroCopy, type HeroCopy } from '../../content/heroCopy';
import styles from './Hero.module.css';

type HeroProps = {
  copy?: HeroCopy | null;
};

export function Hero({ copy = approvedHeroCopy }: HeroProps) {
  if (copy === null) {
    return null;
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Domaća granola</p>
          <h1 id="hero-heading" className={styles.headline}>
            {copy.headline}
          </h1>
          <p className={styles.supporting}>{copy.supporting}</p>
          <Link className={styles.cta} to={ROUTES.granolas}>
            {copy.ctaLabel}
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
            src="/images/hero-granola.svg"
            alt=""
            width={720}
            height={540}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
