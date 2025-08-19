import { AdminPage } from './../page/admin-page';
import { expect, test } from '@playwright/test';
import { LoginPage } from '../page/login-page';
import { HomePage } from '../page/home-page';

let loginpage: LoginPage;
let homePage: HomePage;
let adminPage: AdminPage

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    loginpage = new LoginPage(page)
    homePage = new HomePage(page)
    adminPage = new AdminPage(page)
    loginpage.realizarLogin('Admin', 'admin123')
    await expect(homePage.nomeUsuario).toBeVisible()
    await homePage.btnAdmin.click()
    await expect(adminPage.tituloAdmin).toBeVisible()
})

test('Filtrar funcionário com sucesso', async ({ page }) => {

    await adminPage.filtroUsuario.fill('user')
    await page.waitForTimeout(3000)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await adminPage.btnBuscar.click()
    await expect(adminPage.usuarioAdmin).toBeVisible()
})

test('Filtrar usuário ESS com sucesso', async ({ page }) => {

    await adminPage.filtroUsuario.fill('ranga')
    await page.waitForTimeout(3000)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await adminPage.btnBuscar.click()
    await expect(adminPage.usuarioEss).toBeVisible()
})