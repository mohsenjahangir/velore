"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Customer } from "@/types";
type State = {
 cart: CartItem[]; wishlist: string[]; user: Customer | null;
 addToCart: (item: CartItem) => void; removeFromCart: (id:string,size:string) => void;
 setQuantity: (id:string,size:string,quantity:number) => void;
 toggleWishlist: (id:string) => void; login: (user:Customer) => void; logout: () => void;
 clearCart: () => void;
};
export const useStore = create<State>()(persist((set) => ({
 cart: [], wishlist: [], user: null,
 addToCart: (item) => set(s => {
  const found = s.cart.find(x => x.productId===item.productId && x.size===item.size && x.color===item.color);
  return {cart: found ? s.cart.map(x => x===found ? {...x,quantity:x.quantity+item.quantity}:x) : [...s.cart,item]};
 }),
 removeFromCart: (id,size) => set(s=>({cart:s.cart.filter(x=>!(x.productId===id&&x.size===size))})),
 setQuantity: (id,size,quantity) => set(s=>({cart: quantity<=0?s.cart.filter(x=>!(x.productId===id&&x.size===size)):s.cart.map(x=>x.productId===id&&x.size===size?{...x,quantity}:x)})),
 toggleWishlist: id => set(s=>({wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]})),
 login: user => set({user}), logout:()=>set({user:null}), clearCart:()=>set({cart:[]})
}),{name:"velore-store",storage:createJSONStorage(()=>localStorage)}));
