import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { PageTitle } from './app/router/PageTitle';
import { ScrollAndFocusManager } from './app/router/ScrollAndFocusManager';
import { ROUTES } from './app/router/routes';
import { LoadingState } from './components/feedback/LoadingState';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { approvedHeroCopy, type HeroCopy } from './content/heroCopy';
import { CartProvider } from './features/cart/CartProvider';
import { HomePage } from './pages/HomePage';

const GranolasPage = lazy(() =>
  import('./pages/GranolasPage').then((module) => ({ default: module.GranolasPage })),
);
const CartPage = lazy(() =>
  import('./pages/CartPage').then((module) => ({ default: module.CartPage })),
);
const RecipesPage = lazy(() =>
  import('./pages/RecipesPage').then((module) => ({ default: module.RecipesPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })),
);
const NotFoundPage = lazy(() =>
  import('./app/router/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);

type AppProps = {
  heroCopy?: HeroCopy | null;
};

export function App({ heroCopy = approvedHeroCopy }: AppProps = {}) {
  useEffect(() => {
    document.documentElement.lang = 'hr';
  }, []);

  return (
    <CartProvider>
      <PageTitle />

      <a className="skip-link" href="#main-content">
        Preskoči na sadržaj
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <ScrollAndFocusManager />
        <Suspense
          fallback={
            <div className="page-loading">
              <LoadingState />
            </div>
          }
        >
          <Routes>
            <Route path={ROUTES.home} element={<HomePage heroCopy={heroCopy} />} />
            <Route path={ROUTES.granolas} element={<GranolasPage />} />
            <Route path={ROUTES.cart} element={<CartPage />} />
            <Route path={ROUTES.recipes} element={<RecipesPage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
    </CartProvider>
  );
}
