"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
import ProductGrid from "@/components/ProductGrid";
export default function ProductDetail(){
 const {slug}=useParams<{slug:string}>();const p=products.find(x=>x.slug===slug);
 const [size,setSize]=useState("");const [color,setColor]=useState(p?.colors[0]||"");const [qty,setQty]=useState(1);const [image,setImage]=useState(0);
 const add=useStore(s=>s.addToCart);const saved=useStore(s=>p?s.wishlist.includes(p.id):false);const toggle=useStore(s=>s.toggleWishlist);
 if(!p)return <main className="container empty-state"><h2>Piece not found</h2><Link href="/shop" className="button">Back to shop</Link></main>;
 return <main className="container"><div className="detail"><div className="gallery" style={{display:"block"}}>
  <div className="gallery-main" style={{position:"relative",width:"100%",aspectRatio:"0.82",background:"#eeeae2",overflow:"hidden"}}><Image src={p.images[image]||p.image} alt={p.name} fill priority sizes="(max-width: 640px) 100vw, 55vw" style={{objectFit:"cover"}}/></div>
  <div className="gallery-thumbs" style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:10,marginTop:12}}>{p.images.map((src,i)=><button key={src} className={image===i?"selected":""} onClick={()=>setImage(i)} aria-label={`View image ${i+1}`} style={{position:"relative",aspectRatio:"0.82",padding:0,border:image===i?"1px solid #222":"1px solid transparent",background:"#eeeae2",overflow:"hidden"}}><Image src={src} alt="" fill sizes="100px" style={{objectFit:"cover"}}/></button>)}</div>
 </div><div className="detail-info"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {p.category}</div>
  <span className="eyebrow">THE VELORE EDIT</span><h1>{p.name}</h1><div className="detail-price">${p.price.toFixed(2)}</div><p className="detail-desc">{p.description}</p>
  <div className="option-label">Color — {color}</div><div className="swatches">{p.colors.map(c=><button className={`swatch ${color===c?"selected":""}`} key={c} onClick={()=>setColor(c)}>{c}</button>)}</div>
  <div className="option-label">Select size</div><div className="sizes">{p.sizes.map(s=><button className={`size-btn ${size===s?"selected":""}`} key={s} onClick={()=>setSize(s)}>{s}</button>)}</div>
  <div className="option-label">Quantity</div><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(Math.min(Math.max(1,p.stock),10,qty+1))}>+</button></div>
  <button className="button" disabled={!p.stock||!size} onClick={()=>add({productId:p.id,quantity:qty,size,color})}>{p.stock?"Add to bag":"Out of stock"}</button>
  <button className="button light" style={{width:"100%",marginTop:10}} onClick={()=>toggle(p.id)}><Heart size={15} fill={saved?"currentColor":"none"}/>{saved?"Saved to wishlist":"Add to wishlist"}</button>
  <p className="stock">{p.stock?`In stock · ${p.stock} available`:"Currently unavailable"} · Complimentary shipping over $300</p>
  <div className="detail-assurance"><span>↗ Thoughtful design</span><span>◇ Secure demo checkout</span><span>□ Easy returns policy</span></div>
 </div></div><section className="related"><div className="section-head"><div><span className="eyebrow">Complete the edit</span><h2>You may also like</h2></div></div><ProductGrid items={products.filter(x=>x.id!==p.id).slice(0,4)}/></section></main>;
}
