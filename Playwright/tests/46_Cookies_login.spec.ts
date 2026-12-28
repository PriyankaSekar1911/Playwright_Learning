import {test, expect,Browser, Cookie} from '@playwright/test'
import fs from 'fs'


const cookieFile = 'C:/Playwright_Learning/Playwright/storage-data/cookies.data.json';
const appURL = 'https://sdetqa.vercel.app/login_app';

test.describe.configure({mode:'serial'})

test('Login and save cookies',async({browser})=>{
   const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(appURL)
        await page.getByRole('textbox', { name: 'Username' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByLabel('🍪 Cookie').check();
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible()

   const cookies=await context.cookies()  //Get all the cookies
   fs.writeFileSync(cookieFile, JSON.stringify(cookies, null, 2));
   
       console.log('Cookies saved successfully.');
   
       await page.waitForTimeout(5000)
   
})
test("Login using saved cookies", async({browser})=>{
   
    const context = await browser.newContext();
    const savedCookies=JSON.parse(fs.readFileSync(cookieFile, 'utf8'));
    context.addCookies(savedCookies)
    const page = await context.newPage();
    await page.goto(appURL)
    await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible()

     await page.waitForTimeout(5000)
    
})

async function getCookiesFromApp(browser:Browser) {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(appURL);

    await page.getByRole('textbox', { name: 'Username' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

    await page.getByLabel('🍪 Cookie').check();
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible();
    const cookies = await context.cookies();
    console.log('Cookies captured successfully.');
    await context.close();
    return cookies;
}

test('Login using Saved Cookies', async ({ browser }) => {
    const savedCookies = await getCookiesFromApp(browser);// Passing browser to the function

    const context = await browser.newContext();
    await context.addCookies(savedCookies);
    console.log('Cookies restored successfully.');

    const page = await context.newPage();
    await page.goto(appURL);

    await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible();

    console.log('Login using cookies successful!');
});
