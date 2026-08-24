import type { Page } from 'playwright';
import { webExpect } from '../support/web-expect';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await webExpect(this.page.locator('[data-test="login-button"]')).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator('[data-test="username"]').fill(username);
    await this.page.locator('[data-test="password"]').fill(password);
    await this.page.locator('[data-test="login-button"]').click();
  }

  async expectError(message: string): Promise<void> {
    await webExpect(this.page.locator('[data-test="error"]')).toHaveText(message);
    await webExpect(this.page).toHaveURL(/\/$/);
  }
}
