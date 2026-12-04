"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";
import { categories } from "@/data/products";

function ShopContent() {
    const params = useSearchParams();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState(params.get("category") || "All");
    const [sort, setSort] = useState(params.get("sort") === "new" ? "new" : "popular");
    const [inStock, setInStock] = useState(false);
    const [max, setMax] = useState(500);

    const { data = [], isLoading, isError, refetch } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
    });

    const shown = useMemo(() => data
        .filter((product) =>
            (category === "All" || product.category === category) &&
            product.name.toLowerCase().includes(query.trim().toLowerCase()) &&
            product.price <= max &&
            (!inStock || product.stock > 0)
        )
        .sort((a, b) => sort === "price-low"
            ? a.price - b.price
            : sort === "price-high"
                ? b.price - a.price
                : sort === "new"
                    ? Number(!!b.isNew) - Number(!!a.isNew)
                    : b.popularity - a.popularity
        ), [data, category, query, sort, inStock, max]);

    const resetFilters = () => {
        setQuery("");
        setCategory("All");
        setSort("popular");
        setMax(500);
        setInStock(false);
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
                    <div className="filter-group">
                        <h3>Category</h3>
                        {categories.map((item) => (
                            <label key={item}>
                                <input type="radio" name="category" checked={category === item} onChange={() => setCategory(item)} />
                                {item}
                            </label>
                        ))}
                    </div>
                    <div className="filter-group">
                        <label htmlFor="max-price"><h3>Price · up to ${max}</h3></label>
                        <input id="max-price" type="range" min="50" max="500" step="25" value={max}
                            onChange={(event) => setMax(Number(event.target.value))} style={{ width: "100%" }}
                            aria-label="Maximum product price" />
                    </div>
                    <div className="filter-group">
                        <label><input type="checkbox" checked={inStock} onChange={(event) => setInStock(event.target.checked)} /> In stock only</label>
                    </div>
                    <button className="text-link" type="button" onClick={resetFilters}>Reset all filters</button>
                </aside>

                <section aria-label="Product collection">
                    <div className="filter-toolbar">
                        <input className="field search-field" placeholder="Search pieces..." value={query}
                            onChange={(event) => setQuery(event.target.value)} aria-label="Search products" />
                        <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                            <option value="popular">Most popular</option>
                            <option value="new">New arrivals</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                        </select>
                    </div>

                    {isLoading ? (
                        <p className="empty-state" role="status">Curating the collection…</p>
                    ) : isError ? (
                        <div className="empty-state" role="alert">
                            <h2>We couldn't load the collection.</h2>
                            <p>Please check your connection and try again.</p>
                            <button className="button light" type="button" onClick={() => void refetch()}>Try again</button>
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
                            <button className="button light" type="button" onClick={resetFilters}>Clear filters</button>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default function Shop() {
    return (
        <Suspense fallback={<p className="empty-state" role="status">Loading shop...</p>}>
            <ShopContent />
        </Suspense>
    );
}
