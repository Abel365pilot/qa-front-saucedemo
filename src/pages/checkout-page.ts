import type { Page } from 'playwright';
import { webExpect } from '../support/web-expect';

export interface CustomerData {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async completePurchase(customer: CustomerData, expectedProduct: string): Promise<void> {
    await this.page.locator('[data-test="firstName"]').fill(customer.firstName);
    await this.page.locator('[data-test="lastName"]').fill(customer.lastName);
    await this.page.locator('[data-test="postalCode"]').fill(customer.postalCode);
    await this.page.locator('[data-test="continue"]').click();

    await webExpect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await webExpect(this.page.locator('[data-test="title"]')).toHaveText(
      'Checkout: Overview'
    );
    await webExpect(this.page.locator('[data-test="inventory-item-name"]')).toHaveText(
      expectedProduct
    );
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectConfirmation(message: string): Promise<void> {
    await webExpect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await webExpect(this.page.locator('[data-test="complete-header"]')).toHaveText(message);
    await webExpect(this.page.locator('[data-test="complete-text"]')).toBeVisible();
    await webExpect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  }
}
