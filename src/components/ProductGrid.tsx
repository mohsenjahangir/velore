import type { Product } from "@/types";
import ProductCard from "./ProductCard";
export default function ProductGrid({items}:{items:Product[]}){return <div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>}
