import type { CartItem, Product } from "@/types";

export const FREE_SHIPPING_THRESHOLD = 300;
export const STANDARD_SHIPPING_FEE = 12;
export const EXPRESS_DELIVERY_FEE = 18;

export type Promotion = { percent: number; minimum: number; label: string };

export const promotions: Record<string, Promotion> = {
  WELCOME10: { percent: 10, minimum: 0, label: "Welcome offer · 10% off" },
  STUDIO15: { percent: 15, minimum: 200, label: "Studio offer · 15% off orders over $200" },
};

export type DeliveryMethod = "standard" | "express";

export type OrderTotals = {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  expressFee: number;
  total: number;
  freeShippingRemaining: number;
};

export function findPromotion(code: string): Promotion | undefined {
  return promotions[code.trim().toUpperCase()];
}

/** Single source of truth for cart, checkout and confirmation totals. */
export function calculateTotals(
  cart: CartItem[],
  catalogue: Product[],
  promoCode = "",
  delivery: DeliveryMethod = "standard",
): OrderTotals {
  const priceById = new Map(catalogue.map((product) => [product.id, product.price]));
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + (priceById.get(item.productId) ?? 0) * item.quantity,
    0,
  );

  const promotion = findPromotion(promoCode);
  const discount =
    promotion && subtotal >= promotion.minimum ? (subtotal * promotion.percent) / 100 : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const expressFee = subtotal > 0 && delivery === "express" ? EXPRESS_DELIVERY_FEE : 0;

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    expressFee,
    total: Math.max(0, subtotal - discount + shipping + expressFee),
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
}

let orderSequence = 0;

/** Demo order reference. Called from event handlers only, never during render. */
export function createOrderId(now: number = Date.now()): string {
  orderSequence = (orderSequence + 1) % 1000;
  return `VL-${(now % 100000).toString().padStart(5, "0")}${orderSequence.toString().padStart(3, "0")}`;
}
