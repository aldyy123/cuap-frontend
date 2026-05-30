import { test, expect } from "@playwright/test";

test.describe("Waitlist form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#waitlist");
    // Ensure the waitlist section is in view
    await page.locator("#waitlist").scrollIntoViewIfNeeded();
  });

  test("submitting a valid email shows success state", async ({ page }) => {
    const timestamp = Date.now();
    const email = `test.e2e+${timestamp}@example.com`;

    await page.fill("#waitlist-email", email);
    await page.click('#waitlist button[type="submit"]');

    await expect(page.locator("#waitlist")).toContainText("Yeay, terdaftar!", {
      timeout: 10_000,
    });
  });

  test("duplicate email submission is idempotent — still shows success", async ({ page }) => {
    const email = "duplicate@example.com";

    // First signup
    await page.fill("#waitlist-email", email);
    await page.click('#waitlist button[type="submit"]');
    await expect(page.locator("#waitlist")).toContainText("Yeay, terdaftar!", {
      timeout: 10_000,
    });

    // Reload to reset React state, then re-enter the email
    await page.reload();
    await page.locator("#waitlist").scrollIntoViewIfNeeded();
    const emailInput = page.locator("#waitlist-email");
    await emailInput.waitFor({ state: "visible", timeout: 15_000 });
    await emailInput.fill(email);
    await page.click('#waitlist button[type="submit"]');
    await expect(page.locator("#waitlist")).toContainText("Yeay, terdaftar!", {
      timeout: 10_000,
    });
  });

  test("submit button is disabled when email input is empty", async ({ page }) => {
    const submitBtn = page.locator('#waitlist button[type="submit"]');
    await expect(submitBtn).toBeDisabled();
  });

  test("invalid email format triggers native HTML5 validation", async ({ page }) => {
    await page.fill("#waitlist-email", "not-an-email");
    // Click submit — browser validation should prevent the request
    await page.click('#waitlist button[type="submit"]');
    // Form should NOT transition to success
    await expect(page.locator("#waitlist")).not.toContainText("Yeay, terdaftar!");
    // Input should still be visible (form not submitted)
    await expect(page.locator("#waitlist-email")).toBeVisible();
  });

  test("loading state appears briefly while request is in flight", async ({ page }) => {
    await page.fill("#waitlist-email", `loading.test+${Date.now()}@example.com`);

    // Intercept the waitlist call to simulate latency
    await page.route("/api/waitlist", async (route) => {
      await new Promise((r) => setTimeout(r, 300));
      await route.continue();
    });

    await page.click('#waitlist button[type="submit"]');
    await expect(page.locator('#waitlist button[type="submit"]')).toContainText("Bentar ya…");
    await expect(page.locator("#waitlist")).toContainText("Yeay, terdaftar!", {
      timeout: 10_000,
    });
  });
});
