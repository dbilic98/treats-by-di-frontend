import styles from './feedback.module.css';

export function EmptyState() {
  return (
    <div className={styles.state} role="status">
      <p className={styles.text}>Trenutno nema dostupnih proizvoda.</p>
      <p className={styles.text}>Provjerite ponovo kasnije.</p>
    </div>
  );
}
