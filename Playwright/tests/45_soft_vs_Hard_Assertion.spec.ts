import{ test, expect}from '@playwright/test'

test('Hard Assertion',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/',{timeout:3000});
    await expect(page).toHaveTitle('Demo Web Shop2');// after this test will fail and  will not  execute the remaining code
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
      const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible({timeout:3000});
})
test('Soft Assertion',async({page})=>{
   await page.goto('https://demowebshop.tricentis.com/',{timeout:3000});
    await expect.soft(page).toHaveTitle('Demo Web Shop2');// after this test will fail and  will execute the remaining code and show the error at the end
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/');
      const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible({timeout:3000});
   await page.locator('#small-searchterms').fill("Laptop"); 
    await page.locator('.button-1.search-box-button').click({force:true})//Bypass the click due to overlay of UI
})