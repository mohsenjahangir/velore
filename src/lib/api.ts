import { products, mockOrders } from "@/data/products";
export async function getProducts() { await new Promise(r=>setTimeout(r,180)); return products; }
export async function getOrders() { await new Promise(r=>setTimeout(r,160)); return mockOrders; }
