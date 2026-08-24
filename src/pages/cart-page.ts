import type { Locator, Page } from 'playwright';
import { exactText } from '../support/text-pattern';
import { webExpect } from '../support/web-expect';

export class CartPage {
  constructor(private readonly page: Page) {}

  private cartItem(productName: string): Locator {
    const matchingName = this.page
      .locator('[data-test="inventory-item-name"]')
      .filter({ hasText: exactText(productName) });

    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: matchingName });
  }

  async open(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
    await webExpect(this.page).toHaveURL(/\/cart\.html$/);
    await webExpect(this.page.locator('[data-test="title"]')).toHaveText('Your Cart');
  }

  async expectProduct(productName: string, expectedPrice: string): Promise<void> {
    const product = this.cartItem(productName);
    await webExpect(product).toHaveCount(1);
    await webExpect(product.locator('[data-test="inventory-item-name"]')).toHaveText(
      productName
    );
    await webExpect(product.locator('[data-test="item-quantity"]')).toHaveText('1');
    await webExpect(product.locator('[data-test="inventory-item-price"]')).toHaveText(
      expectedPrice
    );
  }

  async startCheckout(): Promise<void> {
    await this.page.locator('[data-test="checkout"]').click();
    await webExpect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
  }
}
