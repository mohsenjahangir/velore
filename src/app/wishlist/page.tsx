"use client";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
export default function Wishlist(){
 const ids=useStore(s=>s.wishlist),clear=useStore(s=>s.clearWishlist);
 const items=products.filter(p=>ids.includes(p.id));
 const exportList=()=>{const data=items.map(({id,name,price,slug})=>({id,name,price,productUrl:typeof window!=="undefined"?window.location.origin+"/products/"+slug:"/products/"+slug}));const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="velore-wishlist.json";a.click();URL.revokeObjectURL(url);};
 return <main className="container"><div className="page-head"><span className="eyebrow">Saved for later</span><h1>Your wishlist</h1><p>A personal edit of pieces you love · {items.length} saved</p>{items.length>0&&<div className="wishlist-actions"><button type="button" onClick={exportList}>Export wishlist ↗</button><button type="button" onClick={()=>{if(window.confirm("Clear your wishlist?"))clear();}}>Clear wishlist</button></div>}</div>{items.length?<section style={{paddingBottom:90}}><ProductGrid items={items}/></section>:<div className="empty-state"><h2>Your wishlist is a blank canvas.</h2><p>Save pieces as you explore the collection.</p><Link href="/shop" className="button">Explore the collection</Link></div>}</main>;
}
