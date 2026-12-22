export type AppPage =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'catalogue'
  | 'blogs'
  | 'contact'
  | 'not-found';

export interface RouteState {
  page: AppPage;
  category?: string;
  categorySlug?: string;
  productType?: string;
  query?: string;
  model?: string;
  modelSlug?: string;
  article?: string;
  quoteSubject?: string;
}

export type NavigateFn = (route: RouteState) => void;
