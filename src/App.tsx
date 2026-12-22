import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SeoHead } from './components/SeoHead';
import { HomePage } from './pages/HomePage';
import type { RouteState } from './types';
import { parseLocation, routeToPath } from './utils/routes';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BlogsPage = lazy(() =>
  import('./pages/BlogsPage').then((m) => ({ default: m.BlogsPage }))
);
const CataloguePage = lazy(() =>
  import('./pages/CataloguePage').then((m) => ({ default: m.CataloguePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);

function PageLoadingFallback() {
  return (
    <main className="flex-1 bg-light-surface py-16 px-4 lg:px-6 max-w-7xl mx-auto w-full">
      <div className="h-8 w-64 bg-light-surface-container rounded animate-pulse mb-4" />
      <div className="h-4 w-96 max-w-full bg-light-surface-container rounded animate-pulse mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-72 bg-light-surface-container-low border border-light-outline-variant rounded-md animate-pulse"
          />
        ))}
      </div>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseLocation(window.location));

  // Normalize legacy hash URLs (e.g. #/products) to clean History API paths
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const initial = parseLocation(window.location);
      const cleanPath = routeToPath(initial);
      window.history.replaceState(null, '', cleanPath);
      setRoute(initial);
    }
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setRoute(parseLocation(window.location));
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleNavigate = useCallback((next: RouteState) => {
    setRoute(next);
    const nextPath = routeToPath(next);
    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (currentPath !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <SeoHead route={route} />
      <Header route={route} onNavigate={handleNavigate} />

      <Suspense fallback={<PageLoadingFallback />}>
        {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route.page === 'products' && <ProductsPage route={route} onNavigate={handleNavigate} />}
        {route.page === 'product-detail' && (
          <ProductDetailPage model={route.model} onNavigate={handleNavigate} />
        )}
        {route.page === 'catalogue' && <CataloguePage onNavigate={handleNavigate} />}
        {route.page === 'blogs' && (
          <BlogsPage articleSlug={route.article} onNavigate={handleNavigate} />
        )}
        {route.page === 'contact' && (
          <ContactPage initialSubject={route.quoteSubject} onNavigate={handleNavigate} />
        )}
        {route.page === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
      </Suspense>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
