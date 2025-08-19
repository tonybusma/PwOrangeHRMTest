import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly tituloDashboard: Locator;
  readonly nomeUsuario: Locator;
  readonly btnLogout: Locator
  readonly btnAdmin: Locator

  constructor(page: Page) {
    this.page = page;
    this.tituloDashboard = page.locator('css=h6 >> text=Dashboard');
    this.btnLogout = page.locator('css=a >> text=Logout');
    this.btnAdmin = page.locator('//a[@href="/web/index.php/admin/viewAdminModule"]');
    this.nomeUsuario = page.locator('//p[@class="oxd-userdropdown-name"]');
  }

}