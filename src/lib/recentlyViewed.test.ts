import { describe, expect, it } from "vitest";
import { pushRecentlyViewed } from "./recentlyViewed";

describe("pushRecentlyViewed", () => {
  it("puts the newest product first and removes duplicates", () => {
    expect(pushRecentlyViewed(["a", "b", "c"], "b")).toEqual(["b", "a", "c"]);
  });
  it("caps the history at six items", () => {
    expect(pushRecentlyViewed(["1", "2", "3", "4", "5", "6"], "7")).toEqual(["7", "1", "2", "3", "4", "5"]);
  });
});
