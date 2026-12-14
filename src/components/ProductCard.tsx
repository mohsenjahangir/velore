"use client";
import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, X, ArrowUpRight, ShoppingBag, ZoomIn } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/store/useStore";
import { useModalBehavior } from "@/hooks/useModalBehavior";

export default function ProductCard({ product }: { product: Product }) {
 const [quickOpen,setQuickOpen]=useState(false);
 const [size,setSize]=useState(product.sizes[0]||"");
 const [color,setColor]=useState(product.colors[0]||"");
 const [added,setAdded]=useState(false);
 const dialogRef=useRef<HTMLElement>(null);
 const closeQuickView=useCallback(()=>setQuickOpen(false),[]);
 useModalBehavior(dialogRef,quickOpen,closeQuickView);
 const saved=useStore(s=>s.wishlist.includes(product.id));
 const toggle=useStore(s=>s.toggleWishlist);
 const add=useStore(s=>s.addToCart);
 const canAdd=product.stock>0 && !!size;
 return <>
  <article className="product-card">
   <div className="product-image">
    <Link className="product-image-link" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"/></Link>
    <span className="image-zoom-hint" aria-hidden="true"><ZoomIn size={13}/> Discover the details</span>
    {product.isNew&&<span className="tag">NEW</span>}
    <button className={`heart-btn ${saved?"active":""}`} onClick={()=>toggle(product.id)} aria-label={saved?"Remove from wishlist":"Add to wishlist"} aria-pressed={saved}><Heart size={18} fill={saved?"currentColor":"none"}/></button>
    <button type="button" className="quick-view-trigger" aria-haspopup="dialog" onClick={()=>{setAdded(false);setQuickOpen(true)}}><span>Quick view</span><ArrowUpRight size={14}/></button>
   </div>
   <div className="product-meta"><div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><span className="product-category">{product.category}</span></div><strong>${product.price.toFixed(2)}</strong></div>
  </article>
  {quickOpen&&<div className="quick-view-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setQuickOpen(false)}}>
   <section ref={dialogRef} tabIndex={-1} className="quick-view-dialog" role="dialog" aria-modal="true" aria-labelledby={`quick-view-${product.id}`}>
    <button className="quick-view-close" type="button" aria-label="Close quick view" onClick={()=>setQuickOpen(false)}><X size={19}/></button>
    <div className="quick-view-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 90vw, 420px"/></div>
    <div className="quick-view-content">
     <span className="eyebrow">THE VELORE EDIT · {product.category}</span>
     <h2 id={`quick-view-${product.id}`}>{product.name}</h2>
     <strong className="quick-view-price">${product.price.toFixed(2)}</strong>
     <p>{product.description}</p>
     <div className="quick-view-label">Color — {color}</div>
     <div className="quick-view-options">{product.colors.map(option=><button key={option} type="button" className={color===option?"selected":""} onClick={()=>setColor(option)}>{option}</button>)}</div>
     <div className="quick-view-label">Select size</div>
     <div className="quick-view-options">{product.sizes.map(option=><button key={option} type="button" className={size===option?"selected":""} onClick={()=>setSize(option)}>{option}</button>)}</div>
     <button className="button quick-view-add" type="button" disabled={!canAdd} onClick={()=>{add({productId:product.id,quantity:1,size,color});setAdded(true)}}><ShoppingBag size={15}/>{product.stock?added?"Added to bag":"Add to bag":"Out of stock"}</button>
     {added&&<p className="quick-view-success" role="status">Added to your bag. Your selection is saved.</p>}
     <Link className="quick-view-details" href={`/products/${product.slug}`} onClick={()=>setQuickOpen(false)}>View full details <ArrowUpRight size={13}/></Link>
    </div>
   </section>
  </div>}
 </>;
}
