import {test, expect} from '@playwright/test'

test('Auth popup', async({browser})=>{
  const context= await browser.newContext(
   {httpCredentials:{
      username:'admin',
      password:'admin'}})

const page=await context.newPage()

// Not a best method.
    //await page.goto("http://admin:admin@the-internet.herokuapp.com/basic_auth");


 await page.goto('https://the-internet.herokuapp.com/basic_auth')

 await expect(page.locator("text=Congratulations")).toBeVisible();
 
})