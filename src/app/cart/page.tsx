"use client";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
export default function Cart(){
 const cart=useStore(s=>s.cart),setQty=useStore(s=>s.setQuantity),remove=useStore(s=>s.removeFromCart);
 const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.productId)?.price||0)*item.quantity,0);
 const shipping=subtotal===0||subtotal>=300?0:12;
 return <main className="container">
  <div className="page-head"><span className="eyebrow">Your selection</span><h1>Shopping bag</h1><p>{cart.reduce((n,item)=>n+item.quantity,0)} thoughtfully selected piece(s)</p></div>
  {!cart.length?<div className="empty-state"><h2>Your bag is taking a breather.</h2><p>Discover pieces made to stay.</p><Link href="/shop" className="button">Continue shopping</Link></div>:
  <div className="cart-layout"><section>{cart.map(item=>{const p=products.find(x=>x.id===item.productId);if(!p)return null;return <div className="cart-item" key={`${item.productId}-${item.size}-${item.color}`}>
   <Image src={p.image} alt={p.name} width={110} height={135}/>
   <div><h3>{p.name}</h3><p>{item.color} · Size {item.size}</p><p>${p.price.toFixed(2)}</p>
    <div className="quantity"><button aria-label="Decrease quantity" onClick={()=>setQty(p.id,item.size,item.color,item.quantity-1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={()=>setQty(p.id,item.size,item.color,Math.min(p.stock,item.quantity+1))}>+</button></div>
    <button className="remove" onClick={()=>remove(p.id,item.size,item.color)}>Remove</button>
   </div><strong>${(p.price*item.quantity).toFixed(2)}</strong>
  </div>})}</section>
  <aside className="summary"><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="summary-row"><span>Shipping</span><span>{shipping===0?"Complimentary":`$${shipping.toFixed(2)}`}</span></div><div className="summary-row summary-total"><span>Total</span><span>${(subtotal+shipping).toFixed(2)}</span></div><p className="stock">{subtotal<300? `Add $${(300-subtotal).toFixed(2)} more for complimentary shipping.`:"Complimentary shipping unlocked."}</p><Link href="/checkout" className="button">Continue to checkout</Link><Link href="/shop" className="text-link" style={{display:"block",textAlign:"center",marginTop:18}}>Continue shopping</Link></aside></div>}
 </main>;
}
