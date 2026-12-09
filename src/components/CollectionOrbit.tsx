"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Product } from "@/types";

export default function CollectionOrbit({ products }: { products: Product[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const visibleProducts = useMemo(
    () => category === "All" ? products : products.filter((product) => product.category === category),
    [category, products],
  );
  const safeIndex = visibleProducts.length ? activeIndex % visibleProducts.length : 0;
  const active = visibleProducts[safeIndex];
  const canNavigate = visibleProducts.length > 1;
  const previous = visibleProducts[(safeIndex - 1 + visibleProducts.length) % visibleProducts.length];
  const next = visibleProducts[(safeIndex + 1) % visibleProducts.length];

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
        <span className="eyebrow">THE COLLECTION / AN INTERACTIVE STUDY</span>
        <h2 id="collection-orbit-title">A closer look<br/><em>at the details.</em></h2>
        <p>Explore the VELORE edit in three dimensions. Choose a collection, move between pieces, and discover the details behind each design.</p>
        <div className="collection-orbit-categories" aria-label="Filter collection by category">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? "is-active" : ""} aria-pressed={category === item} onClick={() => selectCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="collection-orbit-index"><span>CURATED PIECES</span><strong>{String(safeIndex + 1).padStart(2, "0")} <i>/</i> {String(visibleProducts.length).padStart(2, "0")}</strong></div>
      </div>

      <div className="collection-orbit-showcase">
        <div
          className="collection-orbit-stage"
          role="group"
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Product carousel. Use left and right arrow keys or swipe to change product."
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
            if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
          }}
          onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            if (Math.abs(delta) > 45 && canNavigate) move(delta < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <div className="collection-orbit-disc collection-orbit-disc--outer"/>
          <div className="collection-orbit-disc collection-orbit-disc--inner"/>
          <button className="collection-orbit-card collection-orbit-card--previous" type="button" disabled={!canNavigate} onClick={() => move(-1)} aria-label={`Previous product: ${previous.name}`}>
            <img src={previous.image} alt="" loading="lazy"/>
            <span>{previous.name}</span>
          </button>
          <div key={active.slug} className="collection-orbit-card collection-orbit-card--active">
            <img src={active.image} alt={active.name} loading="eager" fetchPriority="high"/>
            <span className="collection-orbit-card-tag">{active.isNew ? "NEW ARRIVAL" : active.isBestSeller ? "BESTSELLER" : "THE EDIT"}</span>
          </div>
          <button className="collection-orbit-card collection-orbit-card--next" type="button" disabled={!canNavigate} onClick={() => move(1)} aria-label={`Next product: ${next.name}`}>
            <img src={next.image} alt="" loading="lazy"/>
            <span>{next.name}</span>
          </button>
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
            <button type="button" onClick={() => move(-1)} aria-label="Previous piece" disabled={!canNavigate}>←</button>
            <button type="button" onClick={() => move(1)} aria-label="Next piece" disabled={!canNavigate}>→</button>
            <Link href={`/products/${active.slug}`}>View piece ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
