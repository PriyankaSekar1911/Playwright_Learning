import {test , expect} from '@playwright/test'

test('Drag and drop practice',async({page})=>{

  await page.goto('https://demo.guru99.com/test/drag_drop.html')

  const from1=page.locator('#credit2 a')
  const to1=page.locator('#bank li')

  const from2=page.locator('#fourth a').first()
  const to2=page.locator('#amt7 li')

  const from3=page.locator('#credit1 a')
  const to3=page.locator('#loan li')

  const from4=page.locator('#fourth a').nth(1)
  const to4=page.locator('#amt8 li')

  await from1.dragTo(to1)
  await from2.dragTo(to2)
  await from3.dragTo(to3)
  await from4.dragTo(to4)

await expect(page.locator('a:has-text("Perfect!")')).toBeVisible()
})