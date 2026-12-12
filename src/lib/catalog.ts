import type { Product } from "@/types";

export const SORT_OPTIONS = ["popular", "new", "price-low", "price-high"] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export const PRICE_CEILING = 500;

export type CatalogFilters = {
  query: string;
  category: string;
  sort: SortOption;
  inStockOnly: boolean;
  maxPrice: number;
};

export const defaultFilters: CatalogFilters = {
  query: "",
  category: "All",
  sort: "popular",
  inStockOnly: false,
  maxPrice: PRICE_CEILING,
};

export function parseSort(value: string | null | undefined): SortOption {
  return SORT_OPTIONS.find((option) => option === value) ?? "popular";
}

function matchesQuery(product: Product, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [product.name, product.category, product.description, ...product.colors].some((field) =>
    field.toLowerCase().includes(needle),
  );
}

const comparators: Record<SortOption, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  new: (a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.popularity - a.popularity,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
};

export function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
  return products
    .filter(
      (product) =>
        (filters.category === "All" || product.category === filters.category) &&
        matchesQuery(product, filters.query) &&
        product.price <= filters.maxPrice &&
        (!filters.inStockOnly || product.stock > 0),
    )
    .sort(comparators[filters.sort]);
}

export function relatedProducts(products: Product[], current: Product, limit = 4): Product[] {
  const sameCategory = products.filter((p) => p.id !== current.id && p.category === current.category);
  const others = products.filter((p) => p.id !== current.id && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}
