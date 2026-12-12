"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/types";

export default function CollectionOrbit({ products }: { products: Product[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const [category, setCategory] = useState("Outerwear");
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleProducts = useMemo(
    () => category === "All" ? products : products.filter((product) => product.category === category),
    [category, products],
  );
  const safeIndex = visibleProducts.length ? activeIndex % visibleProducts.length : 0;
  const active = visibleProducts[safeIndex];
  const canNavigate = visibleProducts.length > 1;

  const selectCategory = (value: string) => {
    setCategory(value);
    setActiveIndex(0);
  };
  const move = (direction: -1 | 1) => {
    if (!visibleProducts.length) return;
    setActiveIndex((current) => (current + direction + visibleProducts.length) % visibleProducts.length);
  };

  if (!active) return null;

  return (
    <section className="collection-orbit-section container" aria-labelledby="collection-orbit-title">
      <div className="collection-orbit-intro">
        <span className="eyebrow">THE COLLECTION / THE VELORE EDIT</span>
        <h2 id="collection-orbit-title">A closer look<br/><em>at the details.</em></h2>
        <p>A focused edit of considered outerwear, selected for its silhouette, texture and everyday versatility.</p>
        <div className="collection-orbit-categories" aria-label="Filter collection by category">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? "is-active" : ""} aria-pressed={category === item} onClick={() => selectCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="collection-orbit-index"><span>CURATED PIECES</span><strong>{String(safeIndex + 1).padStart(2, "0")} <i>/</i> {String(visibleProducts.length).padStart(2, "0")}</strong></div>
      </div>

      <div className="collection-orbit-showcase">
        <div className="collection-orbit-stage collection-orbit-stage--single">
          <div className="collection-orbit-card collection-orbit-card--active" key={active.slug}>
            <img src={active.image} alt={active.name} loading="eager" />
            <span className="collection-orbit-card-tag">{active.isNew ? "NEW ARRIVAL" : active.isBestSeller ? "BESTSELLER" : "THE EDIT"}</span>
          </div>
          <button className="collection-orbit-nav collection-orbit-nav--prev" type="button" disabled={!canNavigate} onClick={() => move(-1)} aria-label="Previous piece">←</button>
          <button className="collection-orbit-nav collection-orbit-nav--next" type="button" disabled={!canNavigate} onClick={() => move(1)} aria-label="Next piece">→</button>
          <div className="collection-orbit-stage-mark">{String(safeIndex + 1).padStart(2, "0")} / {String(visibleProducts.length).padStart(2, "0")}</div>
        </div>
        <div className="collection-orbit-product" aria-live="polite">
          <div>
            <span className="eyebrow">{active.category} / {active.colors.length} COLOR OPTIONS</span>
            <h3>{active.name}</h3>
            <p>{active.description}</p>
            <strong>${active.price.toLocaleString("en-US")}</strong>
          </div>
          <div className="collection-orbit-actions">
            <Link href={`/products/${active.slug}`}>View piece ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
