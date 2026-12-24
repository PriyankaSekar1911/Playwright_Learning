import {test, expect} from '@playwright/test'

test('Page Fixture practice',async({page})=>{
  await page.goto('https://demowebshop.tricentis.com/')
  await page.click('text=Register')
  await expect(page).toHaveURL(/register/)
})

test('Context Fixture Practice',async({context})=>{
  const page1=await context.newPage()
  
  await page1.goto('https://demowebshop.tricentis.com/')
  await page1.click('text=Register')
  await expect(page1).toHaveURL(/register/)

  const page2=await context.newPage()

  await page2.goto('https://demowebshop.tricentis.com/')
  await page2.click('text=Register')
  await expect(page2).toHaveURL(/register/)

await context.close()
})

test('Browser Fixture Practice',async({browser})=>{
  const context1=await browser.newContext()

  const context1_page1=await context1.newPage()
  await context1_page1.goto('https://demowebshop.tricentis.com/')
  await context1_page1.click('text=Register')
  await expect(context1_page1).toHaveURL(/register/)

  const context1_page2=await context1.newPage()
  await context1_page2.goto('https://demowebshop.tricentis.com/')
  await context1_page2.click('text=Register')
  await expect(context1_page2).toHaveURL(/register/)

  const context2=await browser.newContext()

  const context2_page1=await context2.newPage()
  await context2_page1.goto('https://demowebshop.tricentis.com/')
  await context2_page1.click('text=Register')
  await expect(context2_page1).toHaveURL(/register/)

  const context2_page2=await context2.newPage()
  await context2_page2.goto('https://demowebshop.tricentis.com/')
  await context2_page2.click('text=Register')
  await expect(context2_page2).toHaveURL(/register/)
})