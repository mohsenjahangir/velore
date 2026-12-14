export const LAST_ORDER_KEY = "velore-last-order";

export type OrderSummary = { id: string; name: string; email: string; total: number };

/** Validates the demo order saved in sessionStorage; returns null for anything malformed. */
export function parseOrderSummary(raw: string | null): OrderSummary | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    const { id, name, email, total } = value as Record<string, unknown>;
    if (typeof id !== "string" || typeof name !== "string" || typeof email !== "string") return null;
    if (typeof total !== "number" || !Number.isFinite(total)) return null;
    return { id, name, email, total };
  } catch {
    return null;
  }
}
