import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SeoHead } from './components/SeoHead';
import { AboutPage } from './pages/AboutPage';
import { BlogsPage } from './pages/BlogsPage';
import { CataloguePage } from './pages/CataloguePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import type { RouteState } from './types';
import { parseLocation, routeToPath } from './utils/routes';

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

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
