"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingBag, Heart, UserRound } from "lucide-react";
import { useStore } from "@/store/useStore";
export default function Header(){
 const [open,setOpen]=useState(false); const cart=useStore(s=>s.cart); const wishlist=useStore(s=>s.wishlist);
 const count=cart.reduce((n,x)=>n+x.quantity,0);
 const links=[["Shop","/shop"],["New arrivals","/shop?sort=new"],["Our story","/#story"]];
 return <header className="header"><div className="header-inner">
  <button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <Link href="/" className="wordmark">VELORE<span>.</span></Link>
  <nav className={`nav ${open?"nav-open":""}`}>{links.map(([t,h])=><Link key={t} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}</nav>
  <div className="header-actions"><Link aria-label="Wishlist" href="/wishlist" className="icon-btn"><Heart/><i>{wishlist.length}</i></Link><Link aria-label="Account" href="/account" className="icon-btn"><UserRound/></Link><Link aria-label="Shopping bag" href="/cart" className="icon-btn bag"><ShoppingBag/><i>{count}</i></Link></div>
 </div></header>
}
