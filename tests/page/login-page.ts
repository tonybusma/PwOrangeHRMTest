import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly campoUsuario: Locator;
  readonly CampoSenha: Locator;
  readonly btnLogin: Locator;
  readonly invalidCredentials: Locator
  readonly senhaRequerida: Locator
  readonly tituloLogin: Locator

  constructor(page: Page) {
    this.page = page;
    this.campoUsuario = page.locator('//input[@name="username"]');
    this.CampoSenha = page.locator('//input[@name="password"]');
    this.btnLogin = page.locator('//button[@type="submit"]');
    this.invalidCredentials = page.locator('css=p >> text=Invalid credentials')
    this.senhaRequerida = page.locator('css=span >> text=Required')
    this.tituloLogin = page.locator('css=h5 >> text=Login')
  }

  async realizarLogin(usuario: string, senha: string) {
    await this.campoUsuario.fill(usuario);
    await this.CampoSenha.fill(senha);
    await this.btnLogin.click();
  }

}