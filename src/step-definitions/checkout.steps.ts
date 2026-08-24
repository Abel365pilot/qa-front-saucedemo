import { Then, When } from '@cucumber/cucumber';
import { SauceDemoWorld } from '../support/custom-world';

When(
  'completa el checkout con nombre {string}, apellido {string} y código postal {string}',
  async function (
    this: SauceDemoWorld,
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    if (!this.selectedProduct) {
      throw new Error('No existe un producto seleccionado para completar el checkout.');
    }

    await this.cartPage.startCheckout();
    await this.checkoutPage.completePurchase(
      { firstName, lastName, postalCode },
      this.selectedProduct
    );
  }
);

Then(
  'debe ver la confirmación {string}',
  async function (this: SauceDemoWorld, message: string): Promise<void> {
    await this.checkoutPage.expectConfirmation(message);
  }
);
