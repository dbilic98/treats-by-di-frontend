import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageTitle } from './routes';

/** Keeps the document title in step with the current private address. */
export function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  return null;
}
