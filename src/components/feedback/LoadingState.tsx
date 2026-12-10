import styles from './feedback.module.css';

export function LoadingState() {
  return (
    <div className={styles.state} role="status" aria-live="polite" aria-busy="true">
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.text}>Učitavanje proizvoda…</p>
    </div>
  );
}
