import pageStyles from '../app/styles/page.module.css';
import { aboutContent, type AboutContent } from '../content/aboutContent';
import { verifiedTrustMessages } from '../content/trustMessages';
import styles from './AboutPage.module.css';

type AboutPageProps = {
  content?: AboutContent | null;
};

export function AboutPage({ content = aboutContent }: AboutPageProps) {
  return (
    <section className={pageStyles.page} aria-labelledby="about-heading">
      <div className={pageStyles.inner}>
        <header className={pageStyles.header}>
          <p className={pageStyles.eyebrow}>O nama</p>
          <h1 id="about-heading" className={pageStyles.heading}>
            O nama
          </h1>
        </header>

        {content?.status === 'approved' ? (
          <div className={styles.approved}>
            <h2 className={pageStyles.panelHeading}>{content.heading}</h2>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            {content.values.length > 0 && (
              <ul className={styles.values}>
                {content.values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className={pageStyles.panel}>
            <p className={pageStyles.pendingBadge}>Sadržaj čeka odobrenje</p>
            <h2 className={pageStyles.panelHeading}>
              Priča o brendu još nije objavljena
            </h2>
            <p className={pageStyles.lead}>
              Ovdje će se naći odobreni tekst o brendu Treats by DI. Do tada ne
              objavljujemo izmišljene detalje, povijest ni tvrdnje.
            </p>

            <h3 className={styles.subheading}>Provjerene informacije</h3>
            <ul className={styles.values}>
              {verifiedTrustMessages.map((message) => (
                <li key={message.id}>
                  <strong>{message.label}</strong>
                  {message.detail && <span className={styles.detail}>{message.detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
