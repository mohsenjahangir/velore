"use client";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
export default function Wishlist(){const ids=useStore(s=>s.wishlist);const items=products.filter(p=>ids.includes(p.id));return <main className="container"><div className="page-head"><span className="eyebrow">Saved for later</span><h1>Your wishlist</h1><p>A personal edit of pieces you love.</p></div>{items.length?<section style={{paddingBottom:90}}><ProductGrid items={items}/></section>:<div className="empty-state"><h2>Your wishlist is a blank canvas.</h2><p>Save pieces as you explore the collection.</p><Link href="/shop" className="button">Explore the collection</Link></div>}</main>}
