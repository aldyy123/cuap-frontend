import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has correct title and meta", async ({ page }) => {
    await expect(page).toHaveTitle(/Cuap/i);
  });

  test("shows navbar with brand name and CTA", async ({ page }) => {
    const navbar = page.locator("header").first();
    await expect(navbar).toContainText("cuap");
    await expect(navbar.locator("a[href='#waitlist']")).toBeVisible();
  });

  test("hero section is visible with new heading and waitlist form", async ({ page }) => {
    const hero = page.locator("#hero");
    await expect(hero.locator("h1")).toContainText("Ruang ngobrol");
    await expect(hero.locator("h1")).toContainText("generasi Indonesia");
    await expect(hero.locator("#waitlist")).toBeVisible();
    await expect(hero.locator("input[type='email']")).toBeVisible();
    await expect(hero.locator("button[type='submit']")).toBeVisible();
  });

  test("features section renders three feature cards", async ({ page }) => {
    const section = page.locator("#fitur");
    await expect(section).toBeVisible();
    await expect(section.locator("h3")).toHaveCount(3);
    await expect(section).toContainText("Live Audio Rooms");
    await expect(section).toContainText("Bangun Komunitas");
    await expect(section).toContainText("Dapatkan Token");
  });

  test("waitlist form is reachable via nav CTA", async ({ page }) => {
    await page.click("header a[href='#waitlist']");
    const waitlistForm = page.locator("#waitlist");
    await expect(waitlistForm).toBeInViewport({ ratio: 0.2 });
  });

  test("theme toggle button is visible in navbar", async ({ page }) => {
    const navbar = page.locator("header").first();
    const toggle = navbar.locator("button[aria-label*='mode']");
    await expect(toggle).toBeVisible();
  });

  test("footer renders navigation links", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer.locator("a[href='/privacy']")).toBeVisible();
    await expect(footer.locator("a[href='/terms']")).toBeVisible();
    await expect(footer.locator("a[href='mailto:halo@cuap.id']")).toBeVisible();
  });
});
