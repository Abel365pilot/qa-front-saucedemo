import {
  IWorldOptions,
  setWorldConstructor,
  World
} from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from 'playwright';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { InventoryPage } from '../pages/inventory-page';
import { LoginPage } from '../pages/login-page';
import { runtimeConfig } from './runtime-config';

export class SauceDemoWorld extends World {
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  traceStarted = false;
  selectedProduct?: string;
  selectedProductPrice?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async initialize(browser: Browser): Promise<void> {
    this.context = await browser.newContext({
      baseURL: runtimeConfig.baseUrl,
      locale: 'en-US',
      viewport: { width: 1440, height: 900 }
    });
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(runtimeConfig.defaultTimeoutMs);
    this.page.setDefaultNavigationTimeout(runtimeConfig.defaultTimeoutMs);

    this.loginPage = new LoginPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }
}

setWorldConstructor(SauceDemoWorld);
