import { expect, test } from '@playwright/test';
import { LoginPage } from '../page/login-page';
import { HomePage } from '../page/home-page';

let loginpage: LoginPage;
let homePage: HomePage;
const usuario = 'Admin';
const senha = 'admin123'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    loginpage = new LoginPage(page)
})

test('Realizar login com sucesso', async ({ page }) => {

    await loginpage.campoUsuario.fill(`${usuario}`)
    await loginpage.CampoSenha.fill(`${senha}`)
    await loginpage.btnLogin.click()

    homePage = new HomePage(page)
    await expect(homePage.tituloDashboard).toBeVisible()
})

test('Login sem sucesso - Senha inválida', async ({ page }) => {

    await loginpage.campoUsuario.fill(`${usuario}`)
    await loginpage.CampoSenha.fill('teste')
    await loginpage.btnLogin.click()

    await expect(loginpage.invalidCredentials).toBeVisible()
})

test('Login sem sucesso - Senha vazia', async ({ page }) => {

    await loginpage.campoUsuario.fill(`${usuario}`)
    await loginpage.btnLogin.click()

    await expect(loginpage.senhaRequerida).toBeVisible()
})

test('Realizar logout com sucesso', async ({ page }) => {

    await loginpage.campoUsuario.fill(`${usuario}`)
    await loginpage.CampoSenha.fill(`${senha}`)
    await loginpage.btnLogin.click()

    homePage = new HomePage(page)
    await expect(homePage.tituloDashboard).toBeVisible()
    await homePage.nomeUsuario.click()
    await homePage.btnLogout.click()

    await expect(loginpage.tituloLogin).toBeVisible()
})