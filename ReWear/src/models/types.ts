export type Department = 'women' | 'men' | 'kids';
export type Category = 'clothing' | 'shoes' | 'accessories';
export type Condition = 'new' | 'like_new' | 'good' | 'used' | 'defects';
export type Usage = 'winter' | 'summer' | 'sport' | 'all_year';
export type ColorKey =
  | 'black'
  | 'white'
  | 'grey'
  | 'beige'
  | 'brown'
  | 'blue'
  | 'green'
  | 'red'
  | 'pink'
  | 'yellow'
  | 'orange'
  | 'purple'
  | 'multi';
export type ArticleStatus = 'available' | 'reserved' | 'sold';
export type ReservationStatus = 'open' | 'confirmed' | 'rejected';
export type SortOrder = 'newest' | 'price_asc' | 'price_desc';

export interface Article {
  id: string;
  title: string;
  department: Department;
  category: Category;
  subcategory: string;
  size: string;
  color: ColorKey;
  usage: Usage[];
  brand: string | null;
  material: string | null;
  condition: Condition;
  price: number;
  description: string | null;
  /** Fotos in Anzeigereihenfolge, das erste ist das Titelbild. */
  images: string[];
  status: ArticleStatus;
  soldPrice: number | null;
  soldAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ArticleInput = Omit<
  Article,
  'id' | 'status' | 'soldPrice' | 'soldAt' | 'createdAt' | 'updatedAt'
>;

export interface Reservation {
  id: string;
  articleId: string;
  buyerName: string;
  buyerContact: string;
  message: string | null;
  status: ReservationStatus;
  createdAt: string;
}

export interface ReservationWithArticle extends Reservation {
  articleTitle: string;
  articlePrice: number;
  articleImageUrl: string | null;
  articleStatus: ArticleStatus;
}

export type ReservationInput = Pick<Reservation, 'articleId' | 'buyerName' | 'buyerContact' | 'message'>;

/** Sicht des Käufers auf eine eigene Reservation. */
export type PurchaseStatus = 'open' | 'confirmed' | 'purchased' | 'rejected' | 'gone';

/** Eintrag in «Meine Einkäufe» – liegt nur auf dem Gerät des Käufers. */
export interface MyReservation {
  reservationId: string;
  articleId: string;
  articleTitle: string;
  articlePrice: number;
  category: Category;
  color: ColorKey;
  createdAt: string;
}

export interface MyReservationWithStatus extends MyReservation {
  status: PurchaseStatus;
  imageUrl: string | null;
}

export interface SellerContact {
  displayName: string;
  email: string;
}

export interface ArticleFilters {
  conditions: Condition[];
  sizes: string[];
  usages: Usage[];
  colors: ColorKey[];
}

export interface SearchParams {
  department?: Department;
  category?: Category;
  subcategory?: string;
  query?: string;
  filters?: ArticleFilters;
  sort?: SortOrder;
}

export interface Seller {
  id: string;
  email: string;
  displayName: string;
}

export const EMPTY_FILTERS: ArticleFilters = { conditions: [], sizes: [], usages: [], colors: [] };
