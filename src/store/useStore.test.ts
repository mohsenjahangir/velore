import { beforeEach, describe, expect, it } from "vitest";
import { useStore } from "./useStore";

describe("store cart and wishlist", () => {
  beforeEach(() => {
    useStore.setState({ cart: [], wishlist: [], user: null });
  });

  it("adds items and increments the same product variant", () => {
    useStore.getState().addToCart({ productId: "p01", quantity: 1, size: "M", color: "Oat" });
    useStore.getState().addToCart({ productId: "p01", quantity: 2, size: "M", color: "Oat" });
    expect(useStore.getState().cart).toHaveLength(1);
    expect(useStore.getState().cart[0].quantity).toBe(3);
  });

  it("keeps different colours as separate cart variants", () => {
    useStore.getState().addToCart({ productId: "p01", quantity: 1, size: "M", color: "Oat" });
    useStore.getState().addToCart({ productId: "p01", quantity: 1, size: "M", color: "Charcoal" });
    expect(useStore.getState().cart).toHaveLength(2);
  });

  it("removes only the selected cart variant", () => {
    useStore.getState().addToCart({ productId: "p01", quantity: 1, size: "M", color: "Oat" });
    useStore.getState().addToCart({ productId: "p01", quantity: 1, size: "M", color: "Charcoal" });
    useStore.getState().removeFromCart("p01", "M", "Oat");
    expect(useStore.getState().cart).toHaveLength(1);
    expect(useStore.getState().cart[0].color).toBe("Charcoal");
  });

  it("updates quantity for the selected variant", () => {
    useStore.getState().addToCart({ productId: "p01", quantity: 2, size: "M", color: "Oat" });
    useStore.getState().setQuantity("p01", "M", "Oat", 4);
    expect(useStore.getState().cart[0].quantity).toBe(4);
  });

  it("toggles wishlist membership", () => {
    useStore.getState().toggleWishlist("p01");
    expect(useStore.getState().wishlist).toContain("p01");
    useStore.getState().toggleWishlist("p01");
    expect(useStore.getState().wishlist).toHaveLength(0);
  });
});
