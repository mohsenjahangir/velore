"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { LAST_ORDER_KEY, parseOrderSummary } from "@/lib/orderSummary";

const subscribe = () => () => {};
const readOrder = () => {
  try {
    return window.sessionStorage.getItem(LAST_ORDER_KEY);
  } catch {
    return null;
  }
};

export default function Success() {
  const raw = useSyncExternalStore(subscribe, readOrder, () => null);
  const order = parseOrderSummary(raw);
  const firstName = order?.name.split(" ")[0];

  return (
    <main className="container success">
      <CheckCircle2 size={46} strokeWidth={1} />
      <span className="eyebrow">Order confirmed</span>
      <h1>Thank you{firstName ? `, ${firstName}` : ""}.</h1>
      <p>
        Your demo order {order?.id ?? "has been placed"} successfully. This is a portfolio
        demonstration; no payment was processed.
      </p>
      {order && <p className="eyebrow">Order total · ${order.total.toFixed(2)}</p>}
      <Link href="/shop" className="button">
        Continue exploring
      </Link>
    </main>
  );
}
