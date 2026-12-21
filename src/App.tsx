import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { BlogsPage } from './pages/BlogsPage';
import { CataloguePage } from './pages/CataloguePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import type { AppPage, RouteState } from './types';

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };

  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart ?? '');
  const validPages: AppPage[] = [
    'home',
    'about',
    'products',
    'product-detail',
    'catalogue',
    'blogs',
    'contact',
  ];
  const page = validPages.includes(pathPart as AppPage) ? (pathPart as AppPage) : 'home';

  return {
    page,
    category: params.get('category') || undefined,
    productType: params.get('type') || undefined,
    query: params.get('q') || undefined,
    model: params.get('model') || undefined,
    article: params.get('article') || undefined,
    quoteSubject: params.get('subject') || undefined,
  };
}

function toHash(route: RouteState): string {
  if (route.page === 'home') return '#/';
  const params = new URLSearchParams();
  if (route.category) params.set('category', route.category);
  if (route.productType) params.set('type', route.productType);
  if (route.query) params.set('q', route.query);
  if (route.model) params.set('model', route.model);
  if (route.article) params.set('article', route.article);
  if (route.quoteSubject) params.set('subject', route.quoteSubject);
  const qs = params.toString();
  return `#/${route.page}${qs ? `?${qs}` : ''}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((next: RouteState) => {
    setRoute(next);
    const nextHash = toHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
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
      {route.page === 'contact' && <ContactPage initialSubject={route.quoteSubject} />}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
