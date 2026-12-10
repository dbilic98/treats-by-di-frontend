import styles from './feedback.module.css';

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className={`${styles.state} ${styles.error}`} role="alert">
      <p className={styles.text}>{message}</p>
      <button className={styles.retry} type="button" onClick={onRetry}>
        Pokušaj ponovo
      </button>
    </div>
  );
}
