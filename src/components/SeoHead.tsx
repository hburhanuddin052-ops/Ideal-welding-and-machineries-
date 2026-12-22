import { useEffect } from 'react';
import { BLOG_ARTICLES } from '../data/blogs';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';
import { HOME_FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import type { RouteState } from '../types';
import { getCategorySlug, getProductSlug } from '../utils/routes';

interface SeoHeadProps {
  route: RouteState;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function getBaseOrigin(): string {
  if (typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')) {
    return window.location.origin;
  }
  return SITE_CONFIG.siteOrigin;
}

function buildSeoPayload(route: RouteState) {
  const origin = getBaseOrigin();
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.companyName,
    url: origin,
    logo: `${origin}${SITE_CONFIG.images.logoOg}`,
    email: SITE_CONFIG.emailDisplay,
    description:
      'Ideal Welding and Machineries offers welding machines, industrial machinery, air compressors, and power tools in Mumbai, India.',
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.companyName,
    url: origin,
    image: `${origin}${SITE_CONFIG.images.ogCover}`,
    logo: `${origin}${SITE_CONFIG.images.logoOg}`,
    email: SITE_CONFIG.emailDisplay,
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 09:30-19:00',
    description:
      'Welding machines, power tools, air compressors, and industrial machinery in Mumbai, India.',
  };

  let title = 'Ideal Welding and Machineries | Welding & Power Tools';
  let description =
    'Explore welding machines, industrial machinery, and power tools in Mumbai at Ideal Welding and Machineries. Browse 30 categories and request a quote today.';
  let path = '/';
  let ogType = 'website';
  let ogImage = `${origin}${SITE_CONFIG.images.ogCover}`;
  let robots = 'index, follow';
  let schemas: Record<string, unknown>[] = [];

  if (route.page === 'home') {
    path = '/';
    schemas = [
      orgSchema,
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.companyName,
        url: origin,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/products?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ];
  } else if (route.page === 'about') {
    title = 'About Us | Ideal Welding and Machineries';
    description =
      'Learn about Ideal Welding and Machineries in Mumbai — our 30 categories of welding machines, power tools, air compressors, and workshop equipment.';
    path = '/about';
    schemas = [
      orgSchema,
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
        ],
      },
    ];
  } else if (route.page === 'catalogue') {
    title = 'PDF Catalogues | Ideal Welding and Machineries';
    description =
      'View or download both official power tools and welding machinery PDF catalogues covering drills, grinders, hammers, compressors, and welders.';
    path = '/catalogue';
    schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Catalogue', item: `${origin}/catalogue` },
        ],
      },
    ];
  } else if (route.page === 'contact') {
    title = 'Contact Us & Quote | Ideal Welding and Machineries';
    description =
      'Request quotes for welding machines, power tools, and industrial machinery from Ideal Welding and Machineries in Mumbai via form or WhatsApp.';
    path = '/contact';
    schemas = [
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${origin}/contact` },
        ],
      },
    ];
  } else if (route.page === 'products') {
    if (route.category) {
      const cat = CATEGORIES.find((c) => c.name === route.category);
      const slug = getCategorySlug(route.category);
      title = `${route.category} | Ideal Welding and Machineries`;
      description = cat
        ? `Browse ${cat.name.toLowerCase()} at Ideal Welding and Machineries. ${cat.desc} Compare specifications, model numbers, and enquire on WhatsApp.`
        : `Browse ${route.category} models and technical specifications at Ideal Welding and Machineries.`;
      path = `/products/${slug}`;
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
            { '@type': 'ListItem', position: 3, name: route.category, item: `${origin}${path}` },
          ],
        },
      ];
    } else if (route.productType) {
      title = `${route.productType} | Ideal Welding and Machineries`;
      description = `Explore industrial ${route.productType.toLowerCase()} including specifications, part numbers, and quick quote enquiries at Ideal Welding and Machineries.`;
      path = '/products';
    } else {
      title = 'Products Catalogue | Ideal Welding and Machineries';
      description =
        'Search 30 categories of welding machines, angle grinders, electric drills, hammers, air compressors, and workshop equipment with exact model numbers.';
      path = '/products';
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          ],
        },
      ];
    }
    if (route.query) {
      robots = 'noindex, follow';
    }
  } else if (route.page === 'product-detail') {
    const product = PRODUCTS.find((p) => p.model === route.model) ?? PRODUCTS[0];
    const slug = getProductSlug(product.model);
    title = `${product.name} ${product.model} | Ideal Welding`;
    description = `${product.name} Model ${product.model} (Part No. ${product.part}). ${product.summary.slice(0, 105)} Enquire now.`;
    path = `/product/${slug}`;
    ogType = 'product';
    ogImage = `${origin}${product.img}`;
    schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product.name} ${product.model}`,
        sku: product.part,
        mpn: product.model,
        category: product.category,
        description: product.summary,
        image: `${origin}${product.img}`,
        url: `${origin}${path}`,
        additionalProperty: product.specs.map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.value,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.category,
            item: `${origin}/products/${getCategorySlug(product.category)}`,
          },
          { '@type': 'ListItem', position: 4, name: product.model, item: `${origin}${path}` },
        ],
      },
    ];
  } else if (route.page === 'blogs') {
    if (route.article) {
      const article = BLOG_ARTICLES.find((a) => a.slug === route.article);
      if (article) {
        title = article.seoTitle;
        description = article.metaDescription;
        path = `/blog/${article.slug}`;
        ogType = 'article';
        ogImage = `${origin}${article.img}`;
        schemas = [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.isoDate,
            dateModified: article.isoDate,
            image: `${origin}${article.img}`,
            mainEntityOfPage: `${origin}${path}`,
            keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
            author: {
              '@type': 'Organization',
              name: SITE_CONFIG.companyName,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.companyName,
              logo: {
                '@type': 'ImageObject',
                url: `${origin}${SITE_CONFIG.images.logoOg}`,
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${origin}${path}` },
            ],
          },
        ];
      }
    } else {
      title = 'Equipment Guides & Blog | Ideal Welding and Machineries';
      description =
        'Read 10 practical guides covering welding machines, angle grinders, electric vs impact drills, IGBT welders, air compressors, safety, and tool care.';
      path = '/blog';
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
          ],
        },
      ];
    }
  } else if (route.page === 'not-found') {
    title = 'Page Not Found | Ideal Welding and Machineries';
    description =
      'The requested page could not be found. Browse welding machines, power tools, and industrial machinery at Ideal Welding and Machineries.';
    path = window.location.pathname;
    robots = 'noindex, follow';
  }

  return {
    title,
    description,
    canonical: `${origin}${path}`,
    ogType,
    ogImage,
    robots,
    schemas,
  };
}

export function SeoHead({ route }: SeoHeadProps) {
  useEffect(() => {
    const seo = buildSeoPayload(route);
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.robots);
    setCanonical(seo.canonical);

    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('property', 'og:site_name', SITE_CONFIG.companyName);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.ogImage);

    // Replace dynamic JSON-LD schemas cleanly
    document
      .querySelectorAll('script[data-dynamic-seo-schema="true"]')
      .forEach((node) => node.remove());

    seo.schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-seo-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [route]);

  return null;
}
