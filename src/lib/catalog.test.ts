import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { defaultFilters, filterProducts, parseSort, relatedProducts } from "./catalog";

describe("filterProducts", () => {
  it("returns the whole catalogue sorted by popularity by default", () => {
    const result = filterProducts(products, defaultFilters);
    expect(result).toHaveLength(products.length);
    const popularity = result.map((p) => p.popularity);
    expect(popularity).toEqual([...popularity].sort((a, b) => b - a));
  });

  it("filters by category", () => {
    const result = filterProducts(products, { ...defaultFilters, category: "Knitwear" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "Knitwear")).toBe(true);
  });

  it("searches name, description and colour case-insensitively", () => {
    const byName = filterProducts(products, { ...defaultFilters, query: "CASHMERE" });
    expect(byName.some((p) => p.slug === "everyday-cashmere-knit")).toBe(true);
    const byColour = filterProducts(products, { ...defaultFilters, query: "charcoal" });
    expect(byColour.every((p) => p.colors.some((c) => c.toLowerCase().includes("charcoal")) || /charcoal/i.test(p.name + p.description + p.category))).toBe(true);
  });

  it("respects the price ceiling and in-stock toggle", () => {
    const result = filterProducts(products, { ...defaultFilters, maxPrice: 200, inStockOnly: true });
    expect(result.every((p) => p.price <= 200 && p.stock > 0)).toBe(true);
  });

  it("sorts by price in both directions", () => {
    const low = filterProducts(products, { ...defaultFilters, sort: "price-low" }).map((p) => p.price);
    const high = filterProducts(products, { ...defaultFilters, sort: "price-high" }).map((p) => p.price);
    expect(low).toEqual([...low].sort((a, b) => a - b));
    expect(high).toEqual([...high].sort((a, b) => b - a));
  });

  it("does not mutate the input array", () => {
    const copy = [...products];
    filterProducts(products, { ...defaultFilters, sort: "price-low" });
    expect(products).toEqual(copy);
  });
});

describe("helpers", () => {
  it("falls back to popular for unknown sort values", () => {
    expect(parseSort("price-low")).toBe("price-low");
    expect(parseSort("garbage")).toBe("popular");
    expect(parseSort(null)).toBe("popular");
  });

  it("recommends same-category pieces first and never the current product", () => {
    const current = products[0];
    const related = relatedProducts(products, current, 4);
    expect(related).toHaveLength(4);
    expect(related.find((p) => p.id === current.id)).toBeUndefined();
    const sameCategory = products.filter((p) => p.id !== current.id && p.category === current.category);
    expect(related.slice(0, sameCategory.length).every((p) => p.category === current.category)).toBe(true);
  });
});
