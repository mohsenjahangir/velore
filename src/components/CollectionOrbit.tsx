"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/types";

export default function CollectionOrbit({ products }: { products: Product[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(0);
  const items = useMemo(
    () => category === "All" ? products : products.filter((product) => product.category === category),
    [category, products]
  );
  const visible = Array.from({ length: Math.min(4, items.length) }, (_, offset) => items[(index + offset) % items.length]);

  function chooseCategory(value: string) {
    setCategory(value);
    setIndex(0);
  }

  function move(direction: -1 | 1) {
    setIndex((current) => (current + direction + items.length) % items.length);
  }

  if (!items.length) return null;

  return (
    <section className="collection-edit container" aria-labelledby="collection-edit-title">
      <div className="collection-edit-top">
        <div className="collection-edit-heading">
          <span className="eyebrow">THE VELORE EDIT / 01—30</span>
          <h2 id="collection-edit-title">Pieces to <em>keep.</em></h2>
          <p>Considered shapes, beautiful textures and the pieces you&apos;ll reach for again.</p>
        </div>
        <div className="collection-edit-controls">
          <div className="collection-edit-filters" aria-label="Filter featured pieces">
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => chooseCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="collection-edit-arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous pieces"><ArrowLeft size={16}/></button>
            <span>{String(index + 1).padStart(2, "0")} <i>/</i> {String(items.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next pieces"><ArrowRight size={16}/></button>
          </div>
        </div>
      </div>

      <div className="collection-edit-grid" aria-live="polite">
        {visible.map((product, position) => (
          <article className="collection-edit-card" key={product.id}>
            <Link href={`/products/${product.slug}`} className="collection-edit-image" aria-label={`View ${product.name}`}>
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 48vw, (max-width: 1100px) 30vw, 23vw" priority={position === 0 && index === 0}/>
              <span className="collection-edit-count">{String(((index + position) % items.length) + 1).padStart(2, "0")}</span>
              <span className="collection-edit-view">Discover piece <ArrowRight size={14}/></span>
            </Link>
            <div className="collection-edit-meta">
              <div><span>{product.category}</span><Link href={`/products/${product.slug}`}>{product.name}</Link></div>
              <strong>${product.price.toLocaleString("en-US")}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
