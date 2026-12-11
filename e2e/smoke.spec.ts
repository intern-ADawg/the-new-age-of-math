import { expect, test } from "@playwright/test";

test("landing loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("acton case route requires sign-in", async ({ page }) => {
  await page.goto("/case/acton-survey");
  await page.waitForURL(/sign-in/, { timeout: 15_000 });
  expect(page.url()).toMatch(/sign-in/);
});