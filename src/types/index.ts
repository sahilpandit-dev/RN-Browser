// ─── Product API ──────────────────────────────────────────────────────────────

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

// ─── Sort ─────────────────────────────────────────────────────────────────────

export type SortOption = 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc';

export interface SortConfig {
  label: string;
  value: SortOption;
}

// ─── Filter ───────────────────────────────────────────────────────────────────

export interface FilterState {
  category: string | null;
  sortOption: SortOption | null;
}

