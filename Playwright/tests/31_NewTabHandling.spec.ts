import {test, expect} from '@playwright/test'

test('New Tab Handling',async({browser})=>{
  const context= await browser.newContext()
  const page= await context.newPage()
  await page.goto('https://sdetqa.vercel.app/autoplay');

const [newTab]= await Promise.all([
  context.waitForEvent('page'),
  page.locator('button',{hasText:'New Tab'}).click()
])

    console.log(await newTab.title())

   await expect(newTab).toHaveTitle(/Playwright/)
   await expect(newTab).toHaveURL(/playwright.dev/)

   await context.close()
})

test('New Window Handling',async({browser})=>{

  const context = await browser.newContext()
  const page = await context.newPage()

  await page.goto('https://sdetqa.vercel.app/autoplay')
  const [newWindow]= await Promise.all([
    context.waitForEvent('page'),
    page.locator('button',{hasText:'New Window'}).click()
  ])

  console.log(await newWindow.title())
     await expect(newWindow).toHaveTitle(/Playwright/)
   await expect(newWindow).toHaveURL(/playwright.dev/)

   await context.close()

})