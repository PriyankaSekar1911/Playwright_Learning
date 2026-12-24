import {test, devices} from '@playwright/test'

test('Emulation from the browser',async({browser})=>{
  const context= await browser.newContext({...devices['iPhone 15']})

  const page= await context.newPage()
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(3000);
})

//Trying to change in from config file- Enable below code in config file
/* 
 {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
     },
     
     */

test('Emulation from config file',async({page})=>{
  await page.goto('https://www.google.com/');
    await page.waitForTimeout(3000);

})

//Disable now 