"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { categories } from "@/data/products";
import {
  PRICE_CEILING,
  defaultFilters,
  SORT_OPTIONS,
  filterProducts,
  parseSort,
  type CatalogFilters,
} from "@/lib/catalog";

const SORT_LABELS: Record<(typeof SORT_OPTIONS)[number], string> = {
  popular: "Most popular",
  new: "New arrivals",
  "price-low": "Price: low to high",
  "price-high": "Price: high to low",
};

function filtersFromParams(params: URLSearchParams): CatalogFilters {
  const category = params.get("category");
  const maxPrice = Number(params.get("max"));
  return {
    query: params.get("q") ?? "",
    category: category && (categories as readonly string[]).includes(category) ? category : "All",
    sort: parseSort(params.get("sort")),
    inStockOnly: params.get("stock") === "1",
    maxPrice: Number.isFinite(maxPrice) && maxPrice >= 50 && maxPrice <= PRICE_CEILING ? maxPrice : PRICE_CEILING,
  };
}

function filtersToQuery(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("q", filters.query.trim());
  if (filters.category !== "All") params.set("category", filters.category);
  if (filters.sort !== "popular") params.set("sort", filters.sort);
  if (filters.inStockOnly) params.set("stock", "1");
  if (filters.maxPrice !== PRICE_CEILING) params.set("max", String(filters.maxPrice));
  return params.toString();
}

function ShopContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlKey = searchParams.toString();

  // Filters are held in local state so the UI responds instantly, and mirrored to the URL so
  // filtered views are shareable and survive reloads. External navigation (e.g. a category link)
  // re-initialises them during render, which is React's recommended "derive from props" pattern.
  const [state, setState] = useState(() => ({ filters: filtersFromParams(searchParams), urlKey }));
  if (state.urlKey !== urlKey) setState({ filters: filtersFromParams(searchParams), urlKey });
  const { filters } = state;

  const update = (patch: Partial<CatalogFilters>) => {
    const next = { ...filters, ...patch };
    const query = filtersToQuery(next);
    setState({ filters: next, urlKey: query });
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };

  // Search input keeps its own text and commits to the filters after a short pause.
  const [searchText, setSearchText] = useState(filters.query);
  useEffect(() => {
    if (searchText === filters.query) return;
    const handle = window.setTimeout(() => update({ query: searchText }), 250);
    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const shown = useMemo(() => filterProducts(data, filters), [data, filters]);

  const resetFilters = () => {
    setSearchText("");
    update({ ...defaultFilters });
  };

  return (
    <main className="container">
      <div className="page-head">
        <span className="eyebrow">The VELORE collection</span>
        <h1>Shop all</h1>
        <p>Pieces designed to work together, and stay with you.</p>
      </div>
      <div className="shop-layout">
        <aside className="filters" aria-label="Product filters">
          <fieldset className="filter-group">
            <legend>Category</legend>
            {categories.map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === item}
                  onChange={() => update({ category: item })}
                />
                {item}
              </label>
            ))}
          </fieldset>
          <div className="filter-group">
            <label htmlFor="max-price">
              <h3>Price · up to ${filters.maxPrice}</h3>
            </label>
            <input
              id="max-price"
              type="range"
              min="50"
              max={PRICE_CEILING}
              step="25"
              value={filters.maxPrice}
              onChange={(event) => update({ maxPrice: Number(event.target.value) })}
              style={{ width: "100%" }}
            />
          </div>
          <div className="filter-group">
            <label>
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(event) => update({ inStockOnly: event.target.checked })}
              />{" "}
              In stock only
            </label>
          </div>
          <button className="text-link" type="button" onClick={resetFilters}>
            Reset all filters
          </button>
        </aside>
        <section aria-label="Product collection">
          <div className="filter-toolbar">
            <input
              className="field search-field"
              type="search"
              placeholder="Search pieces, categories, colours..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search products by name, category, description or colour"
            />
            <select
              className="select"
              value={filters.sort}
              onChange={(event) => update({ sort: parseSort(event.target.value) })}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </select>
          </div>
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : isError ? (
            <div className="empty-state" role="alert">
              <h2>We couldn&apos;t load the collection.</h2>
              <p>Please check your connection and try again.</p>
              <button className="button light" type="button" onClick={() => void refetch()}>
                Try again
              </button>
            </div>
          ) : shown.length ? (
            <>
              <p className="eyebrow" style={{ marginBottom: 18 }} aria-live="polite">
                Showing {shown.length} of {data.length} pieces
              </p>
              <ProductGrid items={shown} />
            </>
          ) : (
            <div className="empty-state">
              <h2>No pieces found</h2>
              <p>Try adjusting your search or filters.</p>
              <button className="button light" type="button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function Shop() {
  return (
    <Suspense
      fallback={
        <main className="container">
          <div className="page-head">
            <span className="eyebrow">The VELORE collection</span>
            <h1>Shop all</h1>
          </div>
          <ProductGridSkeleton count={8} />
        </main>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

