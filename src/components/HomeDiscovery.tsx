"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

const styleEdits = [
  { id: "minimal", label: "Quiet minimal", note: "Clean lines, soft neutrals, fewer better pieces.", categories: ["Outerwear", "Tops", "Trousers"] },
  { id: "layers", label: "Soft layers", note: "Tactile knits and relaxed pieces made to layer.", categories: ["Knitwear", "Outerwear"] },
  { id: "details", label: "Finishing touches", note: "Small details that make a simple outfit yours.", categories: ["Accessories", "Tops"] },
];

const looks = [
  { id: "workday", number: "01", name: "The considered workday", mood: "Polished, never overdone", slugs: ["longline-trench-coat", "draped-satin-blouse", "pleated-wide-leg-trouser", "sculptural-hoop-earrings"] },
  { id: "weekend", number: "02", name: "Off-duty ease", mood: "Comfort with a point of view", slugs: ["textured-alpaca-cardigan", "boxy-linen-shirt", "wide-leg-denim", "structured-shoulder-bag"] },
  { id: "evening", number: "03", name: "After hours", mood: "Soft structure, subtle shine", slugs: ["soft-structure-blazer", "draped-satin-blouse", "fine-chain-necklace", "structured-shoulder-bag"] },
];

export default function HomeDiscovery({ products }: { products: Product[] }) {
  const [activeStyle, setActiveStyle] = useState(styleEdits[0].id);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const selectedStyle = styleEdits.find((style) => style.id === activeStyle) ?? styleEdits[0];
  const recommendations = useMemo(
    () => products.filter((product) => selectedStyle.categories.includes(product.category) && product.stock > 0).slice(0, 4),
    [products, selectedStyle]
  );

  return (
    <div className="home-discovery">
      <section className="style-finder container" aria-labelledby="style-finder-title">
        <div className="style-finder-copy">
          <span className="eyebrow">A little direction goes a long way</span>
          <h2 id="style-finder-title">Find your <em>kind</em> of everyday.</h2>
          <p>Choose the mood that feels most like you. We’ll narrow the collection to a considered edit.</p>
          <div className="style-options" role="group" aria-label="Choose a style edit">
            {styleEdits.map((style) => (
              <button type="button" key={style.id} className={activeStyle === style.id ? "is-active" : ""} onClick={() => setActiveStyle(style.id)} aria-pressed={activeStyle === style.id}>{style.label}<span>↗</span></button>
            ))}
          </div>
          <p className="style-note" aria-live="polite">{selectedStyle.note}</p>
        </div>
        <div className="style-results">
          <div className="style-results-head"><span>THE {selectedStyle.label.toUpperCase()} EDIT</span><Link href={`/shop?category=${selectedStyle.categories[0]}`}>Explore edit ↗</Link></div>
          <div className="style-product-row">
            {recommendations.map((product) => (
              <article className="style-product" key={product.id}>
                <button type="button" className="style-product-image" onClick={() => setQuickView(product)} aria-label={`Quick view ${product.name}`}>
                  <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 42vw, 18vw" />
                  <span>Quick view +</span>
                </button>
                <strong>{product.name}</strong><small>${product.price.toFixed(2)}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lookbook-section container" aria-labelledby="lookbook-title">
        <div className="section-head">
          <div><span className="eyebrow">One point of view, head to toe</span><h2 id="lookbook-title">The lookbook edits.</h2></div>
          <span className="lookbook-caption">CURATED OUTFITS · SHOP EACH PIECE</span>
        </div>
        <div className="lookbook-grid">
          {looks.map((look) => {
            const items = look.slugs.map((slug) => products.find((product) => product.slug === slug)).filter((product): product is Product => Boolean(product));
            const cover = items[0];
            if (!cover) return null;
            return <article className="lookbook-card" key={look.id}>
              <Link href={`/products/${cover.slug}`} className="lookbook-cover">
                <Image src={cover.image} alt={look.name} fill sizes="(max-width: 700px) 90vw, 30vw" />
                <span>THE EDIT / {look.number}</span><b>↗</b>
              </Link>
              <div className="lookbook-card-copy"><div><h3>{look.name}</h3><p>{look.mood}</p></div><span>{items.length} PIECES</span></div>
              <div className="lookbook-items">{items.map((product) => <Link key={product.id} href={`/products/${product.slug}`}>{product.name}<span>${product.price}</span></Link>)}</div>
            </article>;
          })}
        </div>
      </section>

      {quickView && <div className="quick-view-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickView(null); }}>
        <section className="quick-view-panel" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
          <button type="button" className="quick-view-close" onClick={() => setQuickView(null)} aria-label="Close quick view">×</button>
          <div className="quick-view-image"><Image src={quickView.image} alt={quickView.name} fill sizes="(max-width: 700px) 90vw, 360px" /></div>
          <div className="quick-view-copy"><span className="eyebrow">{quickView.category}</span><h2 id="quick-view-title">{quickView.name}</h2><strong>${quickView.price.toFixed(2)}</strong><p>{quickView.description}</p><span className="quick-view-stock">{quickView.stock > 0 ? `Available · ${quickView.stock} in stock` : "Currently unavailable"}</span><Link className="button" href={`/products/${quickView.slug}`}>View product details ↗</Link></div>
        </section>
      </div>}
    </div>
  );
}
