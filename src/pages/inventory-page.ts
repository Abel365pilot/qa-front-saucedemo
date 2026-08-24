import type { Locator, Page } from 'playwright';
import { exactText } from '../support/text-pattern';
import { webExpect } from '../support/web-expect';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  private productCard(productName: string): Locator {
    const matchingName = this.page
      .locator('[data-test="inventory-item-name"]')
      .filter({ hasText: exactText(productName) });

    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: matchingName });
  }

  async expectLoaded(): Promise<void> {
    await webExpect(this.page).toHaveURL(/\/inventory\.html$/);
    await webExpect(this.page.locator('[data-test="title"]')).toHaveText('Products');
    await webExpect(this.page.locator('[data-test="inventory-list"]')).toBeVisible();
  }

  async addProduct(productName: string): Promise<string> {
    const product = this.productCard(productName);
    await webExpect(product).toHaveCount(1);
    const price = product.locator('[data-test="inventory-item-price"]');
    await webExpect(price).toHaveText(/^\$\d+\.\d{2}$/);
    const capturedPrice = (await price.innerText()).trim();
    await product.getByRole('button', { name: 'Add to cart' }).click();
    return capturedPrice;
  }

  async expectProductAdded(productName: string): Promise<void> {
    const product = this.productCard(productName);
    await webExpect(product).toHaveCount(1);
    await webExpect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async expectCartCount(count: number): Promise<void> {
    await webExpect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      String(count)
    );
  }
}
