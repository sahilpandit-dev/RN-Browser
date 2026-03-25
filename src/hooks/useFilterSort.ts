import { useMemo } from 'react';
import { Product, FilterState } from '../types';

export function useFilterSort(
  products: Product[],
  searchQuery: string,
  filterState: FilterState,
): Product[] {
  return useMemo(() => {
    let result = [...products];

    // Apply search filter (title and category)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    // Apply category filter
    if (filterState.category) {
      result = result.filter((p) => p.category === filterState.category);
    }

    // Apply sort
    switch (filterState.sortOption) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name_asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name_desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return result;
  }, [products, searchQuery, filterState]);
}
