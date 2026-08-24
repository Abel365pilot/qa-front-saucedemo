import { Given, Then, When } from '@cucumber/cucumber';
import { SauceDemoWorld } from '../support/custom-world';

When(
  'agrega el producto {string} desde el inventario',
  async function (this: SauceDemoWorld, productName: string): Promise<void> {
    this.selectedProductPrice = await this.inventoryPage.addProduct(productName);
    this.selectedProduct = productName;
  }
);

Given(
  'que ha agregado el producto {string} al carrito',
  async function (this: SauceDemoWorld, productName: string): Promise<void> {
    this.selectedProductPrice = await this.inventoryPage.addProduct(productName);
    this.selectedProduct = productName;
  }
);

Then(
  'el indicador del carrito debe mostrar {int} producto(s)',
  async function (this: SauceDemoWorld, count: number): Promise<void> {
    await this.inventoryPage.expectCartCount(count);
  }
);

Then(
  'el producto {string} debe quedar marcado como agregado',
  async function (this: SauceDemoWorld, productName: string): Promise<void> {
    await this.inventoryPage.expectProductAdded(productName);
  }
);

When(
  'abre el carrito de compras',
  async function (this: SauceDemoWorld): Promise<void> {
    await this.cartPage.open();
  }
);

Given(
  'ha abierto el carrito de compras',
  async function (this: SauceDemoWorld): Promise<void> {
    await this.cartPage.open();
  }
);

Then(
  'debe ver el producto {string} en el carrito',
  async function (this: SauceDemoWorld, productName: string): Promise<void> {
    if (!this.selectedProductPrice) {
      throw new Error('No se capturó el precio del producto antes de abrir el carrito.');
    }
    await this.cartPage.expectProduct(productName, this.selectedProductPrice);
  }
);
