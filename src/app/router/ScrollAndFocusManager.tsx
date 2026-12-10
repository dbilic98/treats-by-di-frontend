import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageTitle } from './routes';

/**
 * Client-side navigation does not reload the document, so scroll position and
 * screen-reader context must be reset explicitly on every pathname change.
 */
export function ScrollAndFocusManager() {
  const { pathname } = useLocation();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const main = document.getElementById('main-content');
    main?.focus({ preventScroll: true });

    setAnnouncement(getPageTitle(pathname));
  }, [pathname]);

  return (
    <div className="visually-hidden" role="status" aria-live="polite">
      {announcement}
    </div>
  );
}
