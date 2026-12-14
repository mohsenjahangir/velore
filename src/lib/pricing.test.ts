import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  EXPRESS_DELIVERY_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  calculateTotals,
  createOrderId,
  findPromotion,
} from "./pricing";

const cheap = products.reduce((a, b) => (a.price <= b.price ? a : b));
const expensive = products.reduce((a, b) => (a.price >= b.price ? a : b));

describe("calculateTotals", () => {
  it("returns zeros for an empty bag with no shipping charge", () => {
    expect(calculateTotals([], products)).toMatchObject({ subtotal: 0, shipping: 0, total: 0, itemCount: 0 });
  });

  it("charges standard shipping below the free-shipping threshold", () => {
    const totals = calculateTotals([{ productId: cheap.id, quantity: 1, size: "M", color: "x" }], products);
    expect(cheap.price).toBeLessThan(FREE_SHIPPING_THRESHOLD);
    expect(totals.shipping).toBe(STANDARD_SHIPPING_FEE);
    expect(totals.freeShippingRemaining).toBeCloseTo(FREE_SHIPPING_THRESHOLD - cheap.price);
  });

  it("unlocks free shipping once the subtotal reaches the threshold", () => {
    const totals = calculateTotals([{ productId: expensive.id, quantity: 1, size: "M", color: "x" }], products);
    expect(expensive.price).toBeGreaterThanOrEqual(FREE_SHIPPING_THRESHOLD);
    expect(totals.shipping).toBe(0);
    expect(totals.freeShippingRemaining).toBe(0);
  });

  it("applies percentage promotions only when the minimum is met", () => {
    const item = { productId: cheap.id, quantity: 1, size: "M", color: "x" };
    expect(calculateTotals([item], products, "WELCOME10").discount).toBeCloseTo(cheap.price * 0.1);
    const belowMinimum = calculateTotals([item], products, "STUDIO15");
    expect(belowMinimum.discount).toBe(cheap.price >= 200 ? cheap.price * 0.15 : 0);
  });

  it("adds the express fee only for express delivery", () => {
    const item = { productId: expensive.id, quantity: 1, size: "M", color: "x" };
    const standard = calculateTotals([item], products, "", "standard");
    const express = calculateTotals([item], products, "", "express");
    expect(express.total - standard.total).toBe(EXPRESS_DELIVERY_FEE);
  });

  it("ignores cart lines whose product no longer exists", () => {
    const totals = calculateTotals([{ productId: "missing", quantity: 2, size: "M", color: "x" }], products);
    expect(totals.subtotal).toBe(0);
    expect(totals.itemCount).toBe(2);
  });
});

describe("promotions and order ids", () => {
  it("normalises promotion codes", () => {
    expect(findPromotion("  welcome10 ")?.percent).toBe(10);
    expect(findPromotion("nope")).toBeUndefined();
  });

  it("generates unique, well-formed order ids for the same timestamp", () => {
    const a = createOrderId(1_700_000_000_000);
    const b = createOrderId(1_700_000_000_000);
    expect(a).toMatch(/^VL-\d{8}$/);
    expect(a).not.toBe(b);
  });
});
