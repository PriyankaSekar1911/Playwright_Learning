import {test , expect} from '@playwright/test'

const URL='https://www.worldometers.info/geography/flags-of-the-world/'
test('Scrolling by Pixel',async({page})=>{
  await page.goto(URL)
  await page.evaluate(()=> window.scrollTo(0,2000))

  const scrollValue=await page.evaluate(()=> window.scrollY)
  console.log('Scrolled Pixel Value:', scrollValue)
   expect(scrollValue).toBe(2000)
})

test('Scrolling to specific element',async({page})=>{
  await page.goto(URL)
  const IndianFlag=page.getByAltText('Flag of India')
  await IndianFlag.scrollIntoViewIfNeeded()
  await expect(IndianFlag).toBeVisible()
})

test('Scroll to the bottom of the document',async({page})=>{
  await page.goto(URL)
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
  await expect(page.getByAltText('Worldometer Logo').last()).toBeVisible()
})
test('Scroll to the bottom of the document and top',async({page})=>{
  await page.goto(URL)
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
  await expect(page.getByAltText('Worldometer Logo').last()).toBeVisible()
  await page.waitForTimeout(3000)
  await page.evaluate(()=>window.scrollTo(0,-document.body.scrollHeight))
  await expect(page.getByAltText('Worldometer Logo').first()).toBeVisible()
})