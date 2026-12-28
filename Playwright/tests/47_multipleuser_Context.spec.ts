import { test, expect } from '@playwright/test';

test('Login as Admin and testUser using separate browser contexts', async ({ browser }) => {

    const adminContext = await browser.newContext();
    const adminPage = await adminContext.newPage();

    await adminPage.goto("https://opensource-demo.orangehrmlive.com/");
    await adminPage.locator('input[name="username"]').fill('Admin');
    await adminPage.locator('input[name="password"]').fill('admin123');
    await adminPage.locator('button[type="submit"]').click();


    const testUserContext = await browser.newContext();
    const testUserPage = await testUserContext.newPage();

    // Login as testUser
    await testUserPage.goto("https://opensource-demo.orangehrmlive.com/");
    await testUserPage.locator('input[name="username"]').fill('Testuser');
    await testUserPage.locator('input[name="password"]').fill('Test@123');
    await testUserPage.locator('button[type="submit"]').click();

    await expect(adminPage.getByRole('link', { name: 'Admin' })).toBeVisible();
    await expect(adminPage.getByRole('link', { name: 'PIM' })).toBeVisible();

    await expect(testUserPage.getByRole('link', { name: 'Admin' })).not.toBeVisible();
    await expect(testUserPage.getByRole('link', { name: 'PIM' })).not.toBeVisible();

    await adminContext.close();
    await testUserContext.close();
});