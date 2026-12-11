"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export default function CapsulePlanner({ products }: { products: Product[] }) {
  const available = useMemo(() => products.filter((product) => product.stock > 0).slice(0, 12), [products]);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem("velore:capsule:v1") || "[]");
      if (Array.isArray(value)) setSelected(value.filter((id): id is string => typeof id === "string"));
    } catch { /* Start with an empty capsule when storage is unavailable. */ }
  }, []);
  const [budget, setBudget] = useState(900);
  const total = available.filter((product) => selected.includes(product.id)).reduce((sum, product) => sum + product.price, 0);
  const remaining = budget - total;
  const toggle = (id: string) => {
    setSelected((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try { localStorage.setItem("velore:capsule:v1", JSON.stringify(next)); } catch { /* Session-only fallback. */ }
      return next;
    });
  };

  return <section className="capsule-planner" aria-labelledby="capsule-title">
    <div className="capsule-intro">
      <span className="eyebrow">BUY WITH A POINT OF VIEW / 01</span>
      <h2 id="capsule-title">Build a wardrobe<br/><em>that works harder.</em></h2>
      <p>Choose the pieces you would actually wear. Keep an eye on your budget and build a considered capsule instead of an endless shopping list.</p>
      <label className="capsule-budget">Your budget <span>$<input aria-label="Capsule budget in dollars" type="number" min="100" max="10000" step="50" value={budget} onChange={(event) => setBudget(Math.max(100, Math.min(10000, Number(event.target.value) || 100)))}/></span></label>
      <div className="capsule-progress" role="progressbar" aria-label="Capsule budget used" aria-valuenow={Math.min(100, Math.round(total / budget * 100))} aria-valuemin={0} aria-valuemax={100}><span style={{ width: Math.min(100, total / budget * 100) + "%" }}/></div>
      <div className="capsule-totals"><span>{selected.length} pieces selected</span><strong className={remaining < 0 ? "over-budget" : ""}>$ {total.toFixed(2)} <small>/ $ {budget.toFixed(2)}</small></strong></div>
      <p className={remaining < 0 ? "capsule-warning" : "capsule-remaining"}>{remaining >= 0 ? "$" + remaining.toFixed(2) + " left in your budget." : "$" + Math.abs(remaining).toFixed(2) + " over budget. Remove a piece or raise your limit."}</p>
      <button type="button" className="capsule-reset" onClick={() => { setSelected([]); try { localStorage.removeItem("velore:capsule:v1"); } catch { /* Ignore storage errors. */ } }}>Reset capsule</button>
    </div>
    <div className="capsule-items">
      {available.map((product) => <article className={selected.includes(product.id) ? "capsule-item is-selected" : "capsule-item"} key={product.id}>
        <Link href={"/products/" + product.slug} className="capsule-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 42vw, 18vw"/></Link>
        <div className="capsule-item-copy"><span>{product.category}</span><strong>{product.name}</strong><b>$ {product.price.toFixed(2)}</b></div>
        <button type="button" onClick={() => toggle(product.id)} aria-pressed={selected.includes(product.id)}>{selected.includes(product.id) ? "✓ Added" : "+ Add piece"}</button>
      </article>)}
    </div>
    <style jsx>{`
      .capsule-planner{display:grid;grid-template-columns:minmax(230px,.72fr) minmax(0,1.28fr);gap:clamp(24px,5vw,70px);padding:72px max(24px,calc((100vw - 1280px)/2));border-top:1px solid #e8e4dc;border-bottom:1px solid #e8e4dc;background:#f7f6f2;color:#292821}
      .capsule-intro{position:sticky;top:30px;align-self:start}.capsule-intro h2{font:500 clamp(32px,4vw,48px)/1.08 'Playfair Display',serif;letter-spacing:-.03em;margin:14px 0}.capsule-intro h2 em{color:#a58d6d}.capsule-intro>p{max-width:390px;color:#77766f;font-size:12px;line-height:1.8}
      .capsule-budget{display:flex;align-items:center;justify-content:space-between;margin:28px 0 12px;color:#77766f;font-size:11px}.capsule-budget span{display:flex;align-items:center;gap:4px;padding:8px 10px;background:#fff;border:1px solid #e3dfd6}.capsule-budget input{width:90px;border:0;outline:0;background:transparent;color:#292821;font:600 13px 'DM Sans',sans-serif}
      .capsule-progress{height:7px;background:#e6e2d9;overflow:hidden}.capsule-progress span{display:block;height:100%;background:#7d8b69;transition:width .25s}.capsule-totals{display:flex;justify-content:space-between;gap:10px;margin-top:12px;color:#77766f;font-size:10px}.capsule-totals strong{color:#292821;font-size:14px}.capsule-totals strong.over-budget{color:#a14d3e}.capsule-totals small{font-size:10px;color:#8e8a80;font-weight:400}.capsule-warning,.capsule-remaining{margin:8px 0!important;font-size:10px!important}.capsule-warning{color:#a14d3e!important}.capsule-remaining{color:#718465!important}.capsule-reset{margin-top:14px;padding:10px 13px;border:1px solid #dcd7cc;background:transparent;color:#6d6a60;font-size:9px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
      .capsule-items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.capsule-item{min-width:0;background:#fff;border:1px solid #e9e5dc;transition:border-color .2s,transform .2s}.capsule-item.is-selected{border-color:#879675;transform:translateY(-2px)}.capsule-image{position:relative;display:block;aspect-ratio:.82;background:#e9e4da}.capsule-image img{object-fit:cover}.capsule-item-copy{display:flex;flex-direction:column;gap:5px;padding:11px 11px 6px}.capsule-item-copy span{font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:#9a9386}.capsule-item-copy strong{font:500 14px/1.3 'Playfair Display',serif;min-height:36px}.capsule-item-copy b{font-size:11px;font-weight:600}.capsule-item>button{width:calc(100% - 22px);margin:7px 11px 11px;padding:9px 7px;border:1px solid #ded9ce;background:#f8f7f3;color:#4b4a42;font-size:9px;cursor:pointer}.capsule-item.is-selected>button{background:#29352a;color:#fff;border-color:#29352a}
      @media(max-width:900px){.capsule-planner{grid-template-columns:1fr;padding:58px 24px}.capsule-intro{position:static}.capsule-items{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:600px){.capsule-planner{padding:48px 18px}.capsule-items{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.capsule-item-copy{padding:9px 9px 5px}.capsule-item-copy strong{font-size:13px}.capsule-item>button{width:calc(100% - 18px);margin:7px 9px 9px}}
    `}</style>
  </section>;
}
