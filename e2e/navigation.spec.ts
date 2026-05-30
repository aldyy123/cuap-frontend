import { test, expect } from "@playwright/test";

test.describe("Page navigation", () => {
  test("privacy page loads with correct heading", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page).toHaveTitle(/Kebijakan Privasi/i);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("terms page loads with correct heading", async ({ page }) => {
    await page.goto("/terms");
    await expect(page).toHaveTitle(/Syarat/i);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("privacy page has a back link to home", async ({ page }) => {
    await page.goto("/privacy");
    const homeLink = page.locator('a[href="/"]');
    await expect(homeLink.first()).toBeVisible();
    await homeLink.first().click();
    await expect(page).toHaveURL("/");
  });

  test("terms page has a back link to home", async ({ page }) => {
    await page.goto("/terms");
    const homeLink = page.locator('a[href="/"]');
    await expect(homeLink.first()).toBeVisible();
    await homeLink.first().click();
    await expect(page).toHaveURL("/");
  });

  test("footer privacy link navigates to /privacy", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer a[href='/privacy']").click();
    await expect(page).toHaveURL("/privacy");
  });

  test("footer terms link navigates to /terms", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer a[href='/terms']").click();
    await expect(page).toHaveURL("/terms");
  });
});
