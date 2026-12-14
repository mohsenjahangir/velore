import { describe, expect, it } from "vitest";
import { parseOrderSummary } from "./orderSummary";

describe("parseOrderSummary", () => {
  it("accepts a well-formed order", () => {
    const raw = JSON.stringify({ id: "VL-1", name: "Ada Lovelace", email: "a@b.co", total: 42 });
    expect(parseOrderSummary(raw)).toMatchObject({ id: "VL-1", total: 42 });
  });
  it("rejects malformed or missing data", () => {
    expect(parseOrderSummary(null)).toBeNull();
    expect(parseOrderSummary("not json")).toBeNull();
    expect(parseOrderSummary(JSON.stringify({ id: 1 }))).toBeNull();
    expect(parseOrderSummary(JSON.stringify({ id: "a", name: "b", email: "c", total: "9" }))).toBeNull();
  });
});
