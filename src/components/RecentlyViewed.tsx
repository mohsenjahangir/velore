"use client";
import { useEffect, useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";

export default function RecentlyViewed() {
 const [ids,setIds]=useState<string[]>([]);
 useEffect(()=>{
  try {
   const raw=JSON.parse(localStorage.getItem("velore:recently-viewed:v1")||"[]");
   if(Array.isArray(raw))setIds(raw.filter((id):id is string=>typeof id==="string").slice(0,6));
  } catch { setIds([]); }
 },[]);
 const items=ids.map(id=>products.find(product=>product.id===id)).filter((product):product is (typeof products)[number]=>Boolean(product));
 if(!items.length)return null;
 return <section className="container recently-viewed"><div className="section-head"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recently viewed.</h2></div></div><ProductGrid items={items}/></section>;
}
