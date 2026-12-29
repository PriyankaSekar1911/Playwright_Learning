 /* annotations
-----------------
Playwright includes five core built-in annotations that natively control test runner behavior

test.skip(): Marks the test as irrelevant and prevents Playwright from running it.
test.fail(): Informs Playwright that the test is expected to fail. If the test actually passes, the runner will throw an error.
test.fixme(): Bypasses execution because the test is known to be broken, crashing, or unstable.
test.slow(): Triples the default test timeout for resource-heavy operations.
test.only(): Focuses execution exclusively on this test, ignoring all other tests in the project
test.describe()
test.step()

*/
import {test, expect} from '@playwright/test'
const URL = 'https://playwright.dev';

test.skip('Skipping the test',async({page})=>{
await page.goto(URL)
await expect(page).toHaveTitle(/Playwright/)
})

test('Skip at runtime',async({page,browserName})=>{

  console.log('Running test in', browserName)
  test.skip(browserName !=='firefox')
  await page.goto(URL)
  await expect(page).toHaveTitle(/Playwright/) 
})

test.fail('Test.fail',async({page})=>{
  await page.goto(URL)
  await expect(page).toHaveTitle(/Wrong Title/) 
})

test.fixme('Test will try to bypass/skip',async({page})=>{
  await page.goto(URL)
  await expect(page).toHaveTitle(/Wrong Title/) 
})

test('Test will slow 3xthan usual',async({page})=>{
  test.slow()
  await page.goto(URL)
await expect(page).toHaveTitle(/Playwright/)
})

test('run time slow',async({page})=>{
  let runtest=true
  if(runtest){
    test.slow()
  }
  
  await page.goto(URL)
await expect(page).toHaveTitle(/Playwright/)

})

test.only('Test.only will execute in this file',async({page})=>{
  await page.goto(URL)
await expect(page).toHaveTitle(/Playwright/)
})



test('Login without test.step()', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
})

test('Login using test.step()', async ({ page }) => {

    await test.step('Open Login Page', async () => {
        await page.goto('https://www.saucedemo.com/');
    });

    await test.step('Enter Login Credentials', async () => {
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
    });

    await test.step('Click Login Button', async () => {
        await page.click('#login-button');
    });

    await test.step('Verify Successful Login', async () => {
        await expect(page).toHaveURL(/inventory/);
        await expect(page.locator('.title')).toHaveText('Products');
    });

});
