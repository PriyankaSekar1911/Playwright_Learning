import {test, expect} from '@playwright/test'

test('popup Handling',async({page})=>{
  await page.goto('https://sdetqa.vercel.app/autoplay.html')

  await page.locator('#PopUp').click()

  const Popup=page.locator('#inlinePopup')
  await expect(Popup).toBeVisible()
  
  await expect(Popup.getByRole('heading', { name: 'Be always in touch' })).toBeVisible();

  await Popup.getByRole('button',{name:'Yes'}).click()
  await expect(Popup).toBeHidden()

})