import {test, expect} from "@playwright/test"

test('Date picker in Range',async({page})=>{
  await page.goto('https://sdetqa.vercel.app/autoplay.html')

  const startDate= page.locator('#start-date')
  const endDate= page.locator('#end-date')

  await startDate.fill('2026-12-26')// in CSS formate is '31-12-2026', It shows error 
  await endDate.fill('2026-12-31')

  await page.locator('button').filter({hasText:'Submit'}).nth(1).click()

  await expect(page.locator('#result')).toBeVisible()

  console.log("Start Date: ",await startDate.inputValue())
  console.log("End Date: ", await endDate.inputValue())

  await expect(startDate).toHaveValue('2026-12-26')
  await expect(endDate).toHaveValue('2026-12-31')
})

/* 
OUTPUT:

Start Date:  2026-12-26
End Date:  2026-12-31

*/