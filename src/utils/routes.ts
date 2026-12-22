import { BLOG_ARTICLES } from '../data/blogs';
import { CATEGORIES, PRODUCTS, type ProductType } from '../data/catalogue';
import { slugify } from '../data/siteConfig';
import type { RouteState } from '../types';

export function getCategorySlug(name: string): string {
  return slugify(name);
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => getCategorySlug(c.name) === slug);
}

export function getProductSlug(model: string): string {
  return slugify(model);
}

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => getProductSlug(p.model) === slug);
}

export function routeToPath(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'catalogue':
      return '/catalogue';
    case 'contact': {
      const qs = route.quoteSubject
        ? `?subject=${encodeURIComponent(route.quoteSubject)}`
        : '';
      return `/contact${qs}`;
    }
    case 'blogs':
      return route.article ? `/blog/${route.article}` : '/blog';
    case 'product-detail': {
      const slug =
        route.modelSlug || (route.model ? getProductSlug(route.model) : '');
      return slug ? `/product/${slug}` : '/products';
    }
    case 'products': {
      const params = new URLSearchParams();
      if (route.query) params.set('q', route.query);
      if (route.productType && !route.category) {
        params.set('type', route.productType);
      }
      const catSlug =
        route.categorySlug ||
        (route.category ? getCategorySlug(route.category) : '');
      const base = catSlug ? `/products/${catSlug}` : '/products';
      const qs = params.toString();
      return `${base}${qs ? `?${qs}` : ''}`;
    }
    case 'not-found':
    default:
      return window.location.pathname || '/';
  }
}

const VALID_TYPES: ProductType[] = [
  'Power Tools',
  'Welding Equipment',
  'Air & Lifting',
  'Accessories',
];

export function parseLocation(loc: Location): RouteState {
  // Support legacy hash links smoothly without losing traffic
  if (loc.hash && loc.hash.startsWith('#/')) {
    const raw = loc.hash.replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const params = new URLSearchParams(queryPart ?? '');
    if (pathPart === 'products') {
      const cat = params.get('category') || undefined;
      return {
        page: 'products',
        category: cat,
        categorySlug: cat ? getCategorySlug(cat) : undefined,
        productType: params.get('type') || undefined,
        query: params.get('q') || undefined,
      };
    }
    if (pathPart === 'product-detail') {
      const model = params.get('model') || undefined;
      const prod = model ? PRODUCTS.find((p) => p.model === model) : undefined;
      if (prod) {
        return {
          page: 'product-detail',
          model: prod.model,
          modelSlug: getProductSlug(prod.model),
        };
      }
    }
    if (pathPart === 'blogs') {
      return { page: 'blogs', article: params.get('article') || undefined };
    }
    if (['about', 'catalogue', 'contact'].includes(pathPart)) {
      return {
        page: pathPart as RouteState['page'],
        quoteSubject: params.get('subject') || undefined,
      };
    }
  }

  const pathname = loc.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(loc.search);

  if (pathname === '/') return { page: 'home' };
  if (pathname === '/about') return { page: 'about' };
  if (pathname === '/catalogue') return { page: 'catalogue' };
  if (pathname === '/contact') {
    return {
      page: 'contact',
      quoteSubject: params.get('subject') || undefined,
    };
  }
  if (pathname === '/products') {
    const rawType = params.get('type') || undefined;
    const validType =
      rawType && VALID_TYPES.includes(rawType as ProductType)
        ? rawType
        : undefined;
    return {
      page: 'products',
      productType: validType,
      query: params.get('q') || undefined,
    };
  }
  if (pathname.startsWith('/products/')) {
    const slug = decodeURIComponent(pathname.slice('/products/'.length));
    const cat = getCategoryBySlug(slug);
    if (cat) {
      return {
        page: 'products',
        category: cat.name,
        categorySlug: slug,
        query: params.get('q') || undefined,
      };
    }
    return { page: 'not-found' };
  }
  if (pathname.startsWith('/product/')) {
    const slug = decodeURIComponent(pathname.slice('/product/'.length));
    const prod = getProductBySlug(slug);
    if (prod) {
      return {
        page: 'product-detail',
        model: prod.model,
        modelSlug: slug,
      };
    }
    return { page: 'not-found' };
  }
  if (pathname === '/blog' || pathname === '/blogs') {
    return { page: 'blogs' };
  }
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.slice('/blog/'.length));
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return { page: 'blogs', article: article.slug };
    }
    return { page: 'not-found' };
  }

  return { page: 'not-found' };
}
