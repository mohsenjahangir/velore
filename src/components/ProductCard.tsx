"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/store/useStore";
export default function ProductCard({product}:{product:Product}){
 const saved=useStore(s=>s.wishlist.includes(product.id)); const toggle=useStore(s=>s.toggleWishlist);
 return <article className="product-card"><div className="product-image"><Link href={`/products/${product.slug}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"/></Link>{product.isNew&&<span className="tag">NEW</span>}<button className={`heart-btn ${saved?"active":""}`} onClick={()=>toggle(product.id)} aria-label={saved?"Remove from wishlist":"Add to wishlist"}><Heart size={18} fill={saved?"currentColor":"none"}/></button></div><div className="product-meta"><div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><span className="product-category">{product.category}</span></div><strong>${product.price.toFixed(2)}</strong></div></article>
}
