"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/store/useStore";
import SizeGuideDialog from "@/components/SizeGuideDialog";
import { useDeliveryWindow } from "@/hooks/useDeliveryWindow";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";
import { RECENTLY_VIEWED_KEY, pushRecentlyViewed } from "@/lib/recentlyViewed";
import { parseStringArray, useLocalStorage } from "@/hooks/useLocalStorage";

const EMPTY: string[] = [];
const MAX_QUANTITY = 10;

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const addToCart = useStore((s) => s.addToCart);
  const saved = useStore((s) => s.wishlist.includes(product.id));
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const delivery = useDeliveryWindow();

  const [, setRecent] = useLocalStorage<string[]>(RECENTLY_VIEWED_KEY, EMPTY, (raw) => parseStringArray(raw));
  useEffect(() => {
    setRecent((current) => pushRecentlyViewed(current, product.id));
  }, [product.id, setRecent]);

  const maxQuantity = Math.min(Math.max(1, product.stock), MAX_QUANTITY);
  const canAdd = product.stock > 0 && Boolean(size);

  const stockMessage =
    product.stock === 0
      ? "Currently unavailable"
      : product.stock <= 5
        ? `Only ${product.stock} left — almost gone`
        : `In stock · ${product.stock} available`;

  return (
    <>
      <div className="option-label">Color — {color}</div>
      <div className="swatches" role="group" aria-label="Colour">
        {product.colors.map((option) => (
          <button
            type="button"
            className={`swatch ${color === option ? "selected" : ""}`}
            key={option}
            aria-pressed={color === option}
            onClick={() => setColor(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="size-heading">
        <div className="option-label">Select size</div>
        <button type="button" className="size-guide-link" onClick={() => setSizeGuideOpen(true)}>
          Size guide ↗
        </button>
      </div>
      <div className="sizes" role="group" aria-label="Size">
        {product.sizes.map((option) => (
          <button
            type="button"
            className={`size-btn ${size === option ? "selected" : ""}`}
            key={option}
            aria-pressed={size === option}
            onClick={() => setSize(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="option-label">Quantity</div>
      <div className="quantity">
        <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
          −
        </button>
        <span aria-live="polite">{quantity}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}
        >
          +
        </button>
      </div>

      <button
        type="button"
        className="button"
        disabled={!canAdd}
        onClick={() => {
          addToCart({ productId: product.id, quantity, size, color });
          setAdded(true);
        }}
      >
        {product.stock === 0 ? "Out of stock" : size ? (added ? "Added to bag ✓" : "Add to bag") : "Select a size"}
      </button>
      <p role="status" className="visually-hidden">
        {added ? `${product.name} added to your bag.` : ""}
      </p>
      <button
        type="button"
        className="button light"
        style={{ width: "100%", marginTop: 10 }}
        aria-pressed={saved}
        onClick={() => toggleWishlist(product.id)}
      >
        <Heart size={15} fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved to wishlist" : "Add to wishlist"}
      </button>
      <p className="stock">
        {stockMessage} · Complimentary shipping over ${FREE_SHIPPING_THRESHOLD}
      </p>
      {delivery && (
        <p className="delivery-estimate">
          Order today for estimated delivery <strong>{delivery}</strong>
        </p>
      )}
      <SizeGuideDialog open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
}
