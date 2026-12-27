import{ test, expect}from '@playwright/test'

test('Hard Assertion',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle('Demo Web Shop2');// after this test will fail and  will not  execute the remaining code
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
      const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();
})
test('Soft Assertion',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/');
    await expect.soft(page).toHaveTitle('Demo Web Shop2');// after this test will fail and  will execute the remaining code and show the error at the end
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/');
      const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();
})