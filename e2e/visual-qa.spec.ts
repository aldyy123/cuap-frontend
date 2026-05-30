import { test, expect, Page } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const THEMES: Array<"light" | "dark"> = ["light", "dark"];

const SURFACES = [
  { name: "landing", path: "/" },
  { name: "privacy", path: "/privacy" },
  { name: "terms", path: "/terms" },
];

const SS_DIR = path.join(__dirname, "../qa-screenshots");
fs.mkdirSync(SS_DIR, { recursive: true });

async function setTheme(page: Page, theme: "light" | "dark") {
  await page.evaluate((t) => {
    localStorage.setItem("theme", t);
    document.documentElement.setAttribute("data-theme", t);
  }, theme);
  await page.waitForTimeout(300);
}

async function captureFullPage(page: Page, filename: string) {
  await page.screenshot({
    path: path.join(SS_DIR, filename),
    fullPage: true,
  });
  console.log(`  SCREENSHOT: ${filename}`);
}

// ── Colour contrast helpers ──────────────────────────────────────────────────
function relativeLuminance(r: number, g: number, b: number): number {
  const srgb = [r, g, b].map((c) => {
    const n = c / 255;
    return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(hex1: string, hex2: string): number {
  function hexToRgb(hex: string) {
    const h = hex.replace("#", "");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  const l1 = relativeLuminance(c1.r, c1.g, c1.b);
  const l2 = relativeLuminance(c2.r, c2.g, c2.b);
  const [light, dark] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

// ── TOKEN CONTRACT from globals.css ─────────────────────────────────────────
// Light theme
const LIGHT = {
  bg: "#FFF8F2",
  surface: "#FFFFFF",
  surfaceAlt: "#F8F6FA",
  text: "#2D2A32",
  textMuted: "#6B6572",
  border: "#C9C5D0",
  accent: "#FF6B47",
  // CUA-60: finalized WCAG-AA hover/pressed values (4.84:1 and 4.57:1 vs charcoal)
  accentHover: "#F76C4C",
  accentPressed: "#F36648",
  accentOnLight: "#D44A28",
  error: "#E63946",
};

// Dark theme
const DARK = {
  bg: "#1A0F2E",
  surface: "#3A1E4D",
  surfaceAlt: "#5C3B7A",
  text: "#FFF8F2",
  textMuted: "#C9C5D0",
  border: "#5C3B7A",
  accent: "#FF6B47",
  error: "#E63946",
};

// ── Tests ─────────────────────────────────────────────────────────────────────

test.describe("CUA-49 Visual QA — Cuap landing + primitives", () => {
  test.setTimeout(120_000);

  // ── 1. Screenshots at all viewports × themes × surfaces ────────────────────
  for (const viewport of VIEWPORTS) {
    for (const theme of THEMES) {
      for (const surface of SURFACES) {
        test(`screenshot: ${surface.name} / ${viewport.name} / ${theme}`, async ({
          page,
        }) => {
          await page.setViewportSize({ width: viewport.width, height: viewport.height });
          await page.goto(surface.path);
          await page.waitForLoadState("networkidle");
          await setTheme(page, theme);
          const filename = `${surface.name}--${viewport.name}--${theme}.png`;
          await captureFullPage(page, filename);
          // Basic: page loaded without a crash
          const title = await page.title();
          expect(title.length).toBeGreaterThan(0);
        });
      }
    }
  }

  // ── 2. WCAG AA contrast — light ───────────────────────────────────────────
  test("contrast: light body text on bg ≥ 4.5", async () => {
    const ratio = contrastRatio(LIGHT.text, LIGHT.bg);
    console.log(`  [light] text on bg: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test("contrast: light muted text on bg ≥ 4.5 (normal text)", async () => {
    const ratio = contrastRatio(LIGHT.textMuted, LIGHT.bg);
    console.log(`  [light] muted on bg: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test("contrast: light accentOnLight on bg ≥ 3.0 (large text)", async () => {
    const ratio = contrastRatio(LIGHT.accentOnLight, LIGHT.bg);
    console.log(`  [light] accentOnLight on bg: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(3.0);
  });

  // Primary button uses dark charcoal (#2D2A32) on vivid accent (#FF6B47) — brand decision CUA-52.
  test("contrast: dark text on accent button ≥ 4.5", async () => {
    const ratio = contrastRatio("#2D2A32", LIGHT.accent);
    console.log(`  dark text on accent: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  // Hover/pressed states — same charcoal-on-accent rule (CUA-57 regression guard).
  // Expected to pass ≥ 4.5:1. If either fails, raise a brand-side design call to
  // lighten/shift the hover hue before merging.
  test("contrast: dark text on accent-hover ≥ 4.5 (CUA-57)", async () => {
    const ratio = contrastRatio("#2D2A32", LIGHT.accentHover);
    console.log(`  dark text on accent-hover: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test("contrast: dark text on accent-pressed ≥ 4.5 (CUA-57)", async () => {
    const ratio = contrastRatio("#2D2A32", LIGHT.accentPressed);
    console.log(`  dark text on accent-pressed: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  // ── 3. WCAG AA contrast — dark ───────────────────────────────────────────
  test("contrast: dark body text on bg ≥ 4.5", async () => {
    const ratio = contrastRatio(DARK.text, DARK.bg);
    console.log(`  [dark] text on bg: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test("contrast: dark muted text on bg ≥ 3.0", async () => {
    const ratio = contrastRatio(DARK.textMuted, DARK.bg);
    console.log(`  [dark] muted on bg: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(3.0);
  });

  test("contrast: dark surface text on surface ≥ 4.5", async () => {
    const ratio = contrastRatio(DARK.text, DARK.surface);
    console.log(`  [dark] text on surface: ${ratio.toFixed(2)}`);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  // ── 4. Accessibility snapshot ─────────────────────────────────────────────
  test("a11y: landing page accessibility snapshot", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // Check key landmarks exist
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    // Navigation label
    const nav = page.locator("nav[aria-label='Footer navigation']");
    await expect(nav).toBeVisible();
    // Form label
    const form = page.locator("form[aria-label='Formulir pendaftaran waitlist']");
    await expect(form).toBeVisible();
    // Email input has visible label (sr-only is OK)
    const emailInput = page.locator("#waitlist-email");
    await expect(emailInput).toBeVisible();
    // Theme toggle aria-label
    const themeBtn = page.locator("button[aria-label]").first();
    await expect(themeBtn).toBeVisible();
  });

  // ── 5. Theme toggle functional check ─────────────────────────────────────
  test("theme: toggle works — attribute flips on click", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // Force light to start clean
    await setTheme(page, "light");
    const themeBtn = page.locator("button[aria-label*='mode']");
    await themeBtn.click();
    await page.waitForTimeout(400);
    const dataTheme = await page.evaluate(
      () => document.documentElement.getAttribute("data-theme")
    );
    expect(dataTheme).toBe("dark");
  });

  // ── 6. Waitlist form states ────────────────────────────────────────────────
  test("waitlist form: submit disabled when email empty", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const btn = page.locator('button[type="submit"]');
    // disabled attr / opacity
    const isDisabled = await btn.evaluate(
      (el) => (el as HTMLButtonElement).disabled
    );
    expect(isDisabled).toBe(true);
  });

  test("waitlist form: submit enabled when email typed", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.fill("#waitlist-email", "test@cuap.id");
    const btn = page.locator('button[type="submit"]');
    const isDisabled = await btn.evaluate(
      (el) => (el as HTMLButtonElement).disabled
    );
    expect(isDisabled).toBe(false);
  });

  // ── 7. Bahasa Indonesia copy spot-check ──────────────────────────────────
  test("copy: key Indonesian strings present on landing", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const body = await page.content();
    const phrases = [
      "Ruang ngobrol untuk",
      "generasi Indonesia",
      "Platform audio sosial",
      "Masukkan email kamu",
      "Daftar Gratis",
      "Kenapa Cuap beda",
      "Live Audio Rooms",
      "Bangun Komunitas",
      "Dapatkan Token",
    ];
    for (const phrase of phrases) {
      expect(body).toContain(phrase);
    }
  });

  // ── 8. Privacy + Terms pages load ────────────────────────────────────────
  test("privacy page: loads without error", async ({ page }) => {
    const res = await page.goto("/privacy");
    expect(res?.status()).toBeLessThan(400);
    await page.waitForLoadState("networkidle");
  });

  test("terms page: loads without error", async ({ page }) => {
    const res = await page.goto("/terms");
    expect(res?.status()).toBeLessThan(400);
    await page.waitForLoadState("networkidle");
  });
});
