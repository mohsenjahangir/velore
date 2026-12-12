"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export default function CollectionOrbit({ products }: { products: Product[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const [category, setCategory] = useState("Outerwear");
  const [index, setIndex] = useState(0);
  const items = useMemo(() => category === "All" ? products : products.filter((p) => p.category === category), [category, products]);
  const activeIndex = items.length ? index % items.length : 0;
  const active = items[activeIndex];
  const move = (direction: -1 | 1) => setIndex((value) => (value + direction + items.length) % items.length);
  const choose = (value: string) => { setCategory(value); setIndex(0); };

  if (!active) return null;

  return (
    <section className="collection-orbit-section container" aria-labelledby="collection-orbit-title">
      <div className="collection-orbit-intro">
        <span className="eyebrow">THE COLLECTION / THE VELORE EDIT</span>
        <h2 id="collection-orbit-title">A closer look<br/><em>at the details.</em></h2>
        <p>Explore considered silhouettes, tactile fabrics and the pieces that make everyday dressing feel effortless.</p>
        <div className="collection-orbit-categories" aria-label="Filter collection by category">
          {categories.map((item) => <button key={item} type="button" className={category === item ? "is-active" : ""} aria-pressed={category === item} onClick={() => choose(item)}>{item}</button>)}
        </div>
        <div className="collection-orbit-index"><span>CURATED PIECES</span><strong>{String(activeIndex + 1).padStart(2,"0")} <i>/</i> {String(items.length).padStart(2,"0")}</strong></div>
      </div>
      <div className="collection-orbit-showcase">
        <div className="collection-orbit-stage" aria-label="Featured product">
          <div className="collection-orbit-card collection-orbit-card--active" key={active.id}>
            <Image src={active.image} alt={active.name} fill sizes="(max-width: 700px) 70vw, 34vw" priority={activeIndex === 0} />
            <span className="collection-orbit-card-tag">{active.isNew ? "NEW ARRIVAL" : active.isBestSeller ? "BESTSELLER" : "THE EDIT"}</span>
          </div>
          <button className="collection-orbit-nav collection-orbit-nav--prev" type="button" onClick={() => move(-1)} disabled={items.length < 2} aria-label="Previous piece">←</button>
          <button className="collection-orbit-nav collection-orbit-nav--next" type="button" onClick={() => move(1)} disabled={items.length < 2} aria-label="Next piece">→</button>
        </div>
        <div className="collection-orbit-product" aria-live="polite">
          <div className="collection-orbit-product-copy">
            <span className="eyebrow">{active.category} / {active.colors.length} COLOR OPTIONS</span>
            <h3>{active.name}</h3>
            <p>{active.description}</p>
            <strong>${active.price.toLocaleString("en-US")}</strong>
          </div>
          <Link href={`/products/${active.slug}`} className="collection-orbit-view">View piece ↗</Link>
        </div>
      </div>
    </section>
  );
}
