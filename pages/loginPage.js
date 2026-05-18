export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameField = page.locator('input[name="username"]');
    this.passwordField = page.locator('input[name="password"]');
    this.submitButton = page.locator(
      'button[type="submit"].orangehrm-login-button',
    );
    this.errorMessage = page.locator(".oxd-alert-content--error");
    this.dashboardTitle = page.locator(".oxd-topbar-header-breadcrumb-module");
    this.userDropdown = page.locator(".oxd-userdropdown-tab");
    this.logoutOption = page.locator("a:has-text('Logout')");
  }

  async goto() {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/");
    await this.page.waitForLoadState("load", { timeout: 120000 });
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.submitButton.click();
  }

  async isLoginSuccessful() {
    try {
      await this.dashboardTitle.waitFor({ timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async getErrorMessage() {
    try {
      await this.errorMessage.waitFor({ timeout: 10000 });
      return await this.errorMessage.innerText();
    } catch {
      return null;
    }
  }

  async logout() {
    try {
      await this.userDropdown.click();
      await this.page.waitForTimeout(500);
      await this.logoutOption.click();
      await this.page.waitForTimeout(1000);
      return true;
    } catch (err) {
      console.error("⚠️ Error during logout:", err.message);
      return false;
    }
  }

  async isLoggedOut() {
    try {
      await this.usernameField.waitFor({ timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }
}
