import {test ,expect} from '@playwright/test'

test('Checking Anchor tags are navigating as expected',async({page})=>
{
  await page.goto("https://sdetqa.vercel.app/autoplay.html");
  
  const Home=await page.locator('a[href="#home"]').click()
  await expect((page).locator('#dataEntryForm')).toBeVisible()

  const Form=await page.locator('a[href="#forms"]').click()
  await expect(page.getByRole('heading',{name:' Dropdowns & more'})).toBeVisible()

  const Tables=await page.locator('a[href="#tables"]').click()
  await expect(page.getByRole('heading',{name:' Static Web Table'})).toBeVisible()

  const Popup=await page.locator('a[href="#popups"]').click()
  await expect(page.getByRole('heading',{name:' Popups'})).toBeVisible()

  const Files=await page.locator('a[href="#files"]').click()
  await expect(page.getByRole('heading',{name:' File Upload'})).toBeVisible()

  const Advanced =await page.locator('a[href="#advanced"]').click()
  await expect(page.getByRole('heading',{name:' Interactive Tooltip'})).toBeVisible()

})