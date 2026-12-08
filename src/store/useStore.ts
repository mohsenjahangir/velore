"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Customer } from "@/types";
type State = {
 cart: CartItem[]; wishlist: string[]; user: Customer | null; promoCode: string;
 addToCart: (item: CartItem) => void;
 removeFromCart: (id:string,size:string,color:string) => void;
 setQuantity: (id:string,size:string,color:string,quantity:number) => void;
 toggleWishlist: (id:string) => void; login: (user:Customer) => void; logout: () => void;
 clearCart: () => void; clearWishlist: () => void; setPromoCode: (code:string) => void; clearPromoCode: () => void;
};
export const useStore = create<State>()(persist((set) => ({
 cart: [], wishlist: [], user: null, promoCode: "",
 addToCart: (item) => set(s => {
  const found = s.cart.find(x => x.productId===item.productId && x.size===item.size && x.color===item.color);
  return {cart: found ? s.cart.map(x => x===found ? {...x,quantity:x.quantity+item.quantity}:x) : [...s.cart,item]};
 }),
 removeFromCart: (id,size,color) => set(s=>({cart:s.cart.filter(x=>!(x.productId===id&&x.size===size&&x.color===color))})),
 setQuantity: (id,size,color,quantity) => set(s=>({cart: quantity<=0?s.cart.filter(x=>!(x.productId===id&&x.size===size&&x.color===color)):s.cart.map(x=>x.productId===id&&x.size===size&&x.color===color?{...x,quantity}:x)})),
 toggleWishlist: id => set(s=>({wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]})),
 login: user => set({user}), logout:()=>set({user:null}),
 clearCart:()=>set({cart:[],promoCode:""}), clearWishlist:()=>set({wishlist:[]}),
 setPromoCode: (code) => set({promoCode:code}), clearPromoCode: () => set({promoCode:""})
}),{name:"velore-store",storage:createJSONStorage(()=>localStorage)}));