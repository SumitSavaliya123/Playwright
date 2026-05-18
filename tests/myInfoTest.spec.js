import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import { MyInfoPage } from "../pages/myInfoPage.js";
import { logError } from "../utils/logError.js";

test.describe("My Info Tests", () => {
  test("Should navigate to My Info page and verify Personal Details section", async ({
    page,
  }, testInfo) => {
    const loginPage = new LoginPage(page);
    const myInfoPage = new MyInfoPage(page);

    try {
      // Login with valid credentials
      await loginPage.goto();
      await loginPage.login("Admin", "admin123");

      // Verify login was successful
      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn).toBe(true);

      // Navigate to My Info page
      await page.locator('a[href="/web/index.php/pim/viewMyDetails"]').click();
      await page.waitForLoadState("load");

      // Verify Personal Details section is visible
      await expect(myInfoPage.personalDetailsHeading).toBeVisible();
      console.log("✓ Personal Details section is visible");
    } catch (err) {
      logError("My Info Test", err);
      await testInfo.attach("Error Screenshot", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
      throw err;
    }
  });
});
