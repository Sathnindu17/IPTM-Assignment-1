import { test, expect } from "@playwright/test";
import testCases from "../data/testcases.json";

// Split test cases by type
const positiveTests = testCases.filter(tc => tc.type === "positive");
const negativeTests = testCases.filter(tc => tc.type === "negative");

/* ===========================
   POSITIVE TEST CASES
=========================== */
test.describe("Positive Translation Tests", () => {
  positiveTests.forEach(tc => {
    test(`${tc.id} - ${tc.name} (UI Real-time update)`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "domcontentloaded",
      });

      const input = page.getByPlaceholder("Input Your Singlish Text Here.");

      const output = page
        .getByText("Sinhala", { exact: true })
        .locator("..")
        .locator("div.whitespace-pre-wrap");

      await input.fill("");
      await input.type(tc.input, { delay: 100 });

      await expect(output).toContainText(tc.expectedContains, {
        timeout: 15000,
      });
    });
  });
});

/* ===========================
   NEGATIVE TEST CASES
=========================== */
test.describe("Negative Translation Tests", () => {
  negativeTests.forEach(tc => {
    test(`${tc.id} - ${tc.name} (UI Validation)`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "domcontentloaded",
      });

      const input = page.getByPlaceholder("Input Your Singlish Text Here.");

      const output = page
        .getByText("Sinhala", { exact: true })
        .locator("..")
        .locator("div.whitespace-pre-wrap");

      await input.fill("");
      await input.type(tc.input, { delay: 100 });

      // For negative cases we expect error / unsupported messages
      await expect(output).toContainText(
        new RegExp(tc.expectedContains, "i"),
        { timeout: 15000 }
      );
    });
  });
});
