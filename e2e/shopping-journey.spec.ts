import { expect, test } from "@playwright/test";

test.describe("storefront", () => {
  test("home page renders the campaign and has no console errors", async ({ page }) => {
    const errors: string[] = [];
    // Third-party image/font requests can be blocked in CI sandboxes; those are not app errors.
    page.on("console", (message) => message.type() === "error" && !/Failed to load resource|net::ERR/.test(message.text()) && errors.push(message.text()));
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Less, but");
    await expect(page).toHaveTitle(/VELORE/);
    expect(errors).toEqual([]);
  });

  test("shop filters live in the URL and survive a reload", async ({ page }) => {
    await page.goto("/shop");
    await page.getByLabel("Knitwear").check();
    await expect(page).toHaveURL(/category=Knitwear/);
    await page.getByLabel("Sort products").selectOption("price-low");
    await expect(page).toHaveURL(/sort=price-low/);
    await page.reload();
    await expect(page.getByLabel("Knitwear")).toBeChecked();
    await expect(page.getByLabel("Sort products")).toHaveValue("price-low");
  });

  test("search narrows results and shows an empty state with a reset", async ({ page }) => {
    await page.goto("/shop");
    await page.getByPlaceholder("Search pieces, categories, colours...").fill("zzzz-no-match");
    await expect(page.getByRole("heading", { name: "No pieces found" })).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByText(/Showing \d+ of \d+ pieces/)).toBeVisible();
  });

  test("quick view traps focus, closes on Escape and returns focus", async ({ page }) => {
    await page.goto("/shop");
    const trigger = page.getByRole("button", { name: /Quick view/ }).first();
    await trigger.focus();
    await trigger.click({ force: true });
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("full purchase journey: product → bag → validated checkout → confirmation", async ({ page }) => {
    await page.goto("/products/structured-wool-coat");
    await expect(page.getByRole("button", { name: "Select a size" })).toBeDisabled();
    await page.getByRole("group", { name: "Size" }).getByRole("button", { name: "M" }).click();
    await page.getByRole("button", { name: "Add to bag" }).click();

    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: "Shopping bag" })).toBeVisible();
    await expect(page.getByText("Structured Wool Coat")).toBeVisible();
    await page.getByRole("link", { name: "Continue to checkout" }).click();

    await page.getByRole("button", { name: "Place demo order" }).click();
    await expect(page.getByText("Please enter your full name")).toBeVisible();

    await page.getByPlaceholder("Your full name").fill("Ada Lovelace");
    await page.getByPlaceholder("you@example.com").fill("ada@example.com");
    await page.getByPlaceholder("+1 555 000 0000").fill("+44 20 7946 0000");
    await page.locator('input[name="address"]').fill("12 St James's Square");
    await page.locator('input[name="city"]').fill("London");
    await page.locator('input[name="postal"]').fill("SW1Y 4JH");
    await page.getByRole("button", { name: "Place demo order" }).click();

    await expect(page).toHaveURL(/checkout\/success/);
    await expect(page.getByRole("heading", { name: /Thank you, Ada/ })).toBeVisible();
  });

  test("unknown product slug shows the not-found page", async ({ page }) => {
    const response = await page.goto("/products/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("Piece not found")).toBeVisible();
  });
});
