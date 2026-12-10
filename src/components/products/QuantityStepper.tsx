import { MAX_QUANTITY, MIN_QUANTITY } from '../../features/cart/cartStorage';
import styles from './QuantityStepper.module.css';

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  label: string;
  min?: number;
  max?: number;
};

export function QuantityStepper({
  value,
  onChange,
  label,
  min = MIN_QUANTITY,
  max = MAX_QUANTITY,
}: QuantityStepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={`Količina za ${label}`}>
      <button
        type="button"
        className={styles.button}
        aria-label={`Smanji količinu za ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span className={styles.value} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={styles.button}
        aria-label={`Povećaj količinu za ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}
