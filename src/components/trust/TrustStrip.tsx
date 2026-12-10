import {
  verifiedTrustMessages,
  type TrustIcon,
  type TrustMessage,
} from '../../content/trustMessages';
import styles from './TrustStrip.module.css';

type TrustStripProps = {
  messages?: readonly TrustMessage[];
};

function Icon({ name }: { name?: TrustIcon }) {
  const common = {
    viewBox: '0 0 24 24',
    width: 26,
    height: 26,
    'aria-hidden': true,
  } as const;

  switch (name) {
    case 'leaf':
      return (
        <svg {...common}>
          <path
            d="M12 21c0-6 3-11 8-14-1 7-4 12-8 14Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 21c0-6-3-11-8-14 1 7 4 12 8 14Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ingredient':
      return (
        <svg {...common}>
          <path
            d="M12 21V8m0 5c-3 0-5-2-5-5 3 0 5 2 5 5Zm0-3c3 0 5-2 5-5-3 0-5 2-5 5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'payment':
      return (
        <svg {...common}>
          <rect
            x="3"
            y="6"
            width="18"
            height="12"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 9h.01M18 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'delivery':
      return (
        <svg {...common}>
          <path
            d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="17.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

export function TrustStrip({ messages = verifiedTrustMessages }: TrustStripProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <ul className={styles.list} aria-label="Informacije o kupovini">
          {messages.map((message) => (
            <li key={message.id} className={styles.item}>
              <span className={styles.icon}>
                <Icon name={message.icon} />
              </span>
              <span className={styles.text}>
                <span className={styles.label}>{message.label}</span>
                {message.detail && <span className={styles.detail}>{message.detail}</span>}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Treats by DI. Sva prava zadržana.
        </p>
      </div>
    </footer>
  );
}
