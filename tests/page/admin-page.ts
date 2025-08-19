import { Page, Locator } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly tituloAdmin: Locator;
  readonly filtroUsuario: Locator;
  readonly opcaoAdmin: Locator;
  readonly opcaoEss: Locator;
  readonly btnBuscar: Locator;
  readonly usuarioAdmin: Locator;
  readonly usuarioEss: Locator;

  constructor(page: Page) {
    this.page = page;
    this.tituloAdmin = page.locator('css=h6 >> text=Admin');
    this.filtroUsuario = page.locator('xpath=//input[@placeholder="Type for hints..."]');
    this.opcaoAdmin = page.locator('css=div >> text=Admin');
    this.opcaoEss = page.locator('css=div >> text=ESS');
    this.btnBuscar = page.locator('css=button >> text= Search ');
    this.usuarioAdmin = page.locator('xpath=//div[@role="cell"][@class="oxd-table-cell oxd-padding-cell"]//div[contains(text(), "Admin")]');
    this.usuarioEss = page.locator('xpath=//div[@role="cell"][@class="oxd-table-cell oxd-padding-cell"]//div[contains(text(), "ESS")]');
  }

}