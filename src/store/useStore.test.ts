import { describe,it,expect,beforeEach } from "vitest";
import { useStore } from "./useStore";
describe("store cart and wishlist",()=>{beforeEach(()=>{useStore.setState({cart:[],wishlist:[],user:null})});
 it("adds items and increments matching variant",()=>{useStore.getState().addToCart({productId:"p01",quantity:1,size:"M",color:"Oat"});useStore.getState().addToCart({productId:"p01",quantity:2,size:"M",color:"Oat"});expect(useStore.getState().cart[0].quantity).toBe(3)});
 it("removes cart item",()=>{useStore.getState().addToCart({productId:"p01",quantity:1,size:"M",color:"Oat"});useStore.getState().removeFromCart("p01","M");expect(useStore.getState().cart).toHaveLength(0)});
 it("toggles wishlist membership",()=>{useStore.getState().toggleWishlist("p01");expect(useStore.getState().wishlist).toContain("p01");useStore.getState().toggleWishlist("p01");expect(useStore.getState().wishlist).toHaveLength(0)});
});
