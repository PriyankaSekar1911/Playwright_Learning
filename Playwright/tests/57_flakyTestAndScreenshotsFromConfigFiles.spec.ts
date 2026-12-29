import {test, expect} from '@playwright/test'

test.describe.configure({retries:3})

test.describe('Unstable Feature Group',()=>{
  test.only('Falky test Handline',async({page})=>{
  await page.goto('https://www.demoblaze.com/index.html');
        await page.getByRole('link', { name: 'Log in' }).click();
        await page.locator('#loginusername').fill('pavanol');
        await page.locator('#loginpassword').fill('test@123');
        await page.getByRole('button', { name: 'Log in' }).click();
        await page.waitForTimeout(10000);
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
        await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  })
})
//npx playwright test tests/57_flakyTestAndScreenshotsFromConfigFiles.spec.ts --headed --trace on   =CLI
//config file: reporter:[['html', {open:'always',outputFolder :'my-reports'}]],

