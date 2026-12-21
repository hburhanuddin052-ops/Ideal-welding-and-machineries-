export type AppPage =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'catalogue'
  | 'blogs'
  | 'contact';

export interface RouteState {
  page: AppPage;
  category?: string;
  productType?: string;
  query?: string;
  model?: string;
  article?: string;
  quoteSubject?: string;
}

export type NavigateFn = (route: RouteState) => void;
