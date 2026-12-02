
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
    const [sort, setSort] = useState(
        params.get("sort") === "new" ? "new" : "popular"
    );
    const [inStock, setInStock] = useState(false);
    const [max, setMax] = useState(500);

    const {
        data = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
    });

    const shown = useMemo(
        () =>
            data
                .filter(
                    (p) =>
                        (category === "All" || p.category === category) &&
                        p.name.toLowerCase().includes(query.toLowerCase()) &&
                        p.price <= max &&
                        (!inStock || p.stock > 0)
                )
                .sort((a, b) =>
                    sort === "price-low"
                        ? a.price - b.price
                        : sort === "price-high"
                            ? b.price - a.price
                            : sort === "new"
                                ? Number(!!b.isNew) - Number(!!a.isNew)
                                : b.popularity - a.popularity
                ),
        [data, category, query, sort, inStock, max]
    );

    return (
        <main className="container">
            <div className="page-head">
                <span className="eyebrow">The VELORE collection</span>
                <h1>Shop all</h1>
                <p>Pieces designed to work together, and stay with you.</p>
            </div>

            <div className="shop-layout">
                <aside className="filters">
                    <div className="filter-group">
                        <h3>Category</h3>
                        {categories.map((c) => (
                            <label key={c}>
                                <input
                                    type="radio"
                                    name="category"
                                    checked={category === c}
                                    onChange={() => setCategory(c)}
                                />
                                {c}
                            </label>
                        ))}
                    </div>

                    <div className="filter-group">
                        <h3>Price · up to ${max}</h3>
                        <input
                            type="range"
                            min="50"
                            max="500"
                            step="25"
                            value={max}
                            onChange={(e) => setMax(Number(e.target.value))}
                            style={{ width: "100%" }}
                        />
                    </div>

                    <div className="filter-group">
                        <label>
                            <input
                                type="checkbox"
                                checked={inStock}
                                onChange={(e) => setInStock(e.target.checked)}
                            />
                            In stock only
                        </label>
                    </div>
                </aside>

                <section>
                    <div className="filter-toolbar">
                        <input
                            className="field search-field"
                            placeholder="Search pieces..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />

                        <select
                            className="select"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="popular">Most popular</option>
                            <option value="new">New arrivals</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                        </select>
                    </div>

                    {isLoading ? (
                        <p className="empty-state">Curating the collection…</p>
                    ) : isError ? (
                        <p className="empty-state">
                            We couldn't load the collection. Please refresh.
                        </p>
                    ) : shown.length ? (
                        <>
                            <p className="eyebrow" style={{ marginBottom: 18 }}>
                                {shown.length} pieces
                            </p>
                            <ProductGrid items={shown} />
                        </>
                    ) : (
                        <div className="empty-state">
                            <h2>No pieces found</h2>
                            <p>Try adjusting your search or filters.</p>
                            <button
                                className="button light"
                                onClick={() => {
                                    setQuery("");
                                    setCategory("All");
                                    setMax(500);
                                    setInStock(false);
                                }}
                            >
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
        <Suspense fallback={<p className="empty-state">Loading shop...</p>}>
            <ShopContent />
        </Suspense>
    );
}
