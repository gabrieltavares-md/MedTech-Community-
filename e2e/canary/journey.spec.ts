import { test, expect } from "@playwright/test";
import { FUNDAMENTOS_IA } from "../../content/fundamentos-ia";

const firstChapter = FUNDAMENTOS_IA.chapters.find((ch) => ch.available);
if (!firstChapter) {
  throw new Error("FUNDAMENTOS_IA has no available chapter to exercise the journey canary against");
}

test("navigates from the IA vertical into an ebook and reads a chapter", async ({ page }) => {
  await page.goto("/ia");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.locator('a[href="/ia/fundamentos-ia"]').first().click();
  await expect(page).toHaveURL(/\/ia\/fundamentos-ia$/);
  await expect(
    page.getByRole("heading", { level: 1, name: FUNDAMENTOS_IA.title })
  ).toBeVisible();

  await page.locator(`a[href="/ia/fundamentos-ia/${firstChapter.slug}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`/ia/fundamentos-ia/${firstChapter.slug}$`));
  await expect(
    page.getByRole("heading", { level: 1, name: firstChapter.title })
  ).toBeVisible();
});
