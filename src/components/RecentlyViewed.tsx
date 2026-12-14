"use client";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/products";
import { parseStringArray, useLocalStorage } from "@/hooks/useLocalStorage";
import { RECENTLY_VIEWED_KEY } from "@/lib/recentlyViewed";

const EMPTY: string[] = [];
const parse = (raw: unknown) => parseStringArray(raw).slice(0, 6);

export default function RecentlyViewed() {
  const [ids] = useLocalStorage<string[]>(RECENTLY_VIEWED_KEY, EMPTY, parse);
  const items = ids.flatMap((id) => products.find((product) => product.id === id) ?? []);
  if (!items.length) return null;
  return (
    <section className="container recently-viewed">
      <div className="section-head">
        <div>
          <span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span>
          <h2>Recently viewed.</h2>
        </div>
      </div>
      <ProductGrid items={items} />
    </section>
  );
}
