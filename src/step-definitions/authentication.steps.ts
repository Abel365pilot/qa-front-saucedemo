import { Given, Then, When } from '@cucumber/cucumber';
import { SauceDemoWorld } from '../support/custom-world';

Given(
  'que el cliente abre la página de inicio de sesión',
  async function (this: SauceDemoWorld): Promise<void> {
    await this.loginPage.open();
  }
);

When(
  'inicia sesión con usuario {string} y contraseña {string}',
  async function (
    this: SauceDemoWorld,
    username: string,
    password: string
  ): Promise<void> {
    await this.loginPage.login(username, password);
  }
);

Then(
  'debe acceder al inventario',
  async function (this: SauceDemoWorld): Promise<void> {
    await this.inventoryPage.expectLoaded();
  }
);

Then(
  'debe ver el mensaje de error {string}',
  async function (this: SauceDemoWorld, message: string): Promise<void> {
    await this.loginPage.expectError(message);
  }
);

Given(
  'que el cliente ha iniciado sesión como {string}',
  async function (this: SauceDemoWorld, username: string): Promise<void> {
    await this.loginPage.open();
    await this.loginPage.login(username, 'secret_sauce');
    await this.inventoryPage.expectLoaded();
  }
);
