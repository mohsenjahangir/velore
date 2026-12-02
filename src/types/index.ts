export type Category = "Outerwear" | "Knitwear" | "Tops" | "Trousers" | "Accessories";
export type Product = {
  id: string; slug: string; name: string; category: Category; price: number;
  description: string; image: string; images: string[]; colors: string[];
  sizes: string[]; stock: number; popularity: number; isNew?: boolean; isBestSeller?: boolean;
};
export type CartItem = { productId: string; quantity: number; size: string; color: string };
export type Customer = { name: string; email: string; phone: string };
export type Order = { id: string; date: string; status: "Processing" | "Shipped" | "Delivered"; total: number; items: number; customer: string };
