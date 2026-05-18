import { logError } from "../utils/logError.js";

export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.dashboardTitle = page.locator(".oxd-topbar-header-breadcrumb-module");
  }

  async isDashboardVisible() {
    try {
      await this.dashboardTitle.waitFor({ timeout: 10000 });
      const titleText = await this.dashboardTitle.innerText();
      return titleText === "Dashboard";
    } catch (err) {
      logError("Dashboard Visibility", err);
      return false;
    }
  }
}
