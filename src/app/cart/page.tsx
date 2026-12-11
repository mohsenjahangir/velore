"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
const promotions: Record<string, { percent: number; minimum: number; label: string }> = {
 WELCOME10: { percent: 10, minimum: 0, label: "Welcome offer · 10% off" },
 STUDIO15: { percent: 15, minimum: 200, label: "Studio offer · 15% off orders over $200" },
};
export default function Cart(){
 const cart=useStore(s=>s.cart),setQty=useStore(s=>s.setQuantity),remove=useStore(s=>s.removeFromCart),toggleWishlist=useStore(s=>s.toggleWishlist),clearCart=useStore(s=>s.clearCart);
 const promoCode=useStore(s=>s.promoCode),setPromoCode=useStore(s=>s.setPromoCode),clearPromoCode=useStore(s=>s.clearPromoCode);
 const [codeInput,setCodeInput]=useState(promoCode),[promoMessage,setPromoMessage]=useState(""),[promoError,setPromoError]=useState(false);
 const itemCount=cart.reduce((n,item)=>n+item.quantity,0);
 const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.productId)?.price||0)*item.quantity,0);
 const promotion=promotions[promoCode],discount=promotion&&subtotal>=promotion.minimum?subtotal*promotion.percent/100:0;
 const shipping=subtotal===0||subtotal>=300?0:12,total=Math.max(0,subtotal-discount+shipping);
 function applyPromo(){
  const normalized=codeInput.trim().toUpperCase(),offer=promotions[normalized];
  if(!offer){setPromoError(true);setPromoMessage("That code isn't recognised. Try WELCOME10 or STUDIO15.");return;}
  if(subtotal<offer.minimum){setPromoError(true);setPromoMessage("This offer requires a $"+offer.minimum.toFixed(0)+" minimum subtotal.");return;}
  setPromoCode(normalized);setPromoError(false);setPromoMessage(offer.label+" applied.");
 }
 function removePromo(){clearPromoCode();setCodeInput("");setPromoMessage("Promotion removed.");setPromoError(false);}
 return <main className="container">
  <div className="page-head"><span className="eyebrow">Your selection</span><h1>Shopping bag</h1><p>{itemCount} thoughtfully selected piece{itemCount===1?"":"s"}</p></div>
  {!cart.length?<div className="empty-state"><h2>Your bag is taking a breather.</h2><p>Discover pieces made to stay.</p><Link href="/shop" className="button">Continue shopping</Link></div>:
  <div className="cart-layout"><section><div className="cart-actions"><button type="button" onClick={()=>{const data=cart.map(item=>({...item,product:products.find(p=>p.id===item.productId)?.name||"Unknown"}));const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="velore-cart.json";a.click();URL.revokeObjectURL(url);}}>Export bag ↗</button><button type="button" onClick={()=>{if(window.confirm("Remove every item from your bag?"))clearCart();}}>Clear bag</button></div>{cart.map(item=>{const p=products.find(x=>x.id===item.productId);if(!p)return null;return <div className="cart-item" key={item.productId+"-"+item.size+"-"+item.color}>
   <Link href={`/products/${p.slug}`} className="cart-product-image-wrap" aria-label={`View ${p.name}`}><Image className="cart-product-image" src={p.image} alt={p.name} width={84} height={106} sizes="84px"/></Link>
   <div><h3>{p.name}</h3><p>{item.color} · Size {item.size}</p><p>${p.price.toFixed(2)}</p>
    <div className="quantity"><button aria-label="Decrease quantity" onClick={()=>setQty(p.id,item.size,item.color,item.quantity-1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" disabled={item.quantity>=p.stock} onClick={()=>setQty(p.id,item.size,item.color,Math.min(p.stock,item.quantity+1))}>+</button></div>
    <div className="cart-item-actions"><button className="remove" onClick={()=>remove(p.id,item.size,item.color)}>Remove</button><button className="remove" onClick={()=>{toggleWishlist(p.id);remove(p.id,item.size,item.color);}}>Save for later ♡</button></div>
   </div><strong>${(p.price*item.quantity).toFixed(2)}</strong>
  </div>})}
  <div className="cart-promo"><div><strong>Have a promotion code?</strong><p>Use WELCOME10 for 10% off, or STUDIO15 on orders over $200.</p></div><div className="promo-controls"><input aria-label="Promotion code" value={codeInput} onChange={e=>setCodeInput(e.target.value)} placeholder="Enter code" autoCapitalize="characters"/><button type="button" className="button light" onClick={applyPromo}>Apply</button></div>{promoMessage&&<p className={promoError?"promo-message error":"promo-message"} role="status">{promoMessage}</p>}</div>
  </section>
  <aside className="summary"><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>{discount>0&&<div className="summary-row promo-applied"><span>{promoCode} · {promotion.percent}% off <button type="button" onClick={removePromo}>Remove</button></span><span>−${discount.toFixed(2)}</span></div>}<div className="summary-row"><span>Shipping</span><span>{shipping===0?"Complimentary":"$"+shipping.toFixed(2)}</span></div><div className="summary-row summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div><p className="stock">{subtotal<300?"Add $"+(300-subtotal).toFixed(2)+" more for complimentary shipping.":"Complimentary shipping unlocked."}</p><div className="shipping-progress" role="progressbar" aria-label="Free shipping progress" aria-valuenow={Math.min(100,subtotal/300*100)} aria-valuemin={0} aria-valuemax={100}><span style={{width:Math.min(100,subtotal/300*100)+"%"}}/></div><p className="delivery-estimate">Estimated dispatch: <strong>1–2 business days</strong></p><Link href="/checkout" className="button">Continue to checkout</Link><Link href="/shop" className="text-link" style={{display:"block",textAlign:"center",marginTop:18}}>Continue shopping</Link></aside></div>}
 </main>;
}
