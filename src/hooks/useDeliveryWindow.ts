"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const formatDay = (offsetDays: number) =>
  new Date(Date.now() + offsetDays * 86_400_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

/** "Mar 3 – Mar 6" style estimate. Null on the server so prerendered HTML never goes stale. */
export function useDeliveryWindow(fromDays = 5, toDays = 8): string | null {
  return useSyncExternalStore(
    subscribe,
    () => `${formatDay(fromDays)} – ${formatDay(toDays)}`,
    () => null,
  );
}
