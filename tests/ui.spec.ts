import { test, expect } from "@playwright/test";

test("Pos_UI_0001 - Real-time output update", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", {
    waitUntil: "domcontentloaded",
  });

  const input = page.getByPlaceholder("Input Your Singlish Text Here.");

  const output = page
    .getByText("Sinhala", { exact: true })
    .locator("..")
    .locator("div.whitespace-pre-wrap");

  // Clear input
  await input.fill("");

  // Type real input slowly (real-time behavior)
  await input.type("mama kanna yanavaa", { delay: 100 });

  // Wait until Sinhala output appears
  await expect(output).toContainText("මම", { timeout: 15000 });

  const out = (await output.textContent()) ?? "";

  expect(out.trim().length).toBeGreaterThan(0);
  expect(out).toMatch(/[\u0D80-\u0DFF]/); // Sinhala characters exist
});
