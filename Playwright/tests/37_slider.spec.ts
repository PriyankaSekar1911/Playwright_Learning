import { test, expect } from '@playwright/test';

const URL='https://sdetqa.vercel.app/autoplay'

test('Range Slider', async({page})=>{
  await page.goto(URL)
  const PriceSlider = page.locator('#priceSlider')
  await PriceSlider.focus()
  await page.keyboard.press('Home')

  for(let i=0; i<50; i++){
    await page.keyboard.press('ArrowRight')
  }

  await expect(PriceSlider).toHaveValue('50')
  await page.waitForTimeout(3000)
})

test('Price Range Slider',async({page})=>{
   await page.goto(URL)
   const minRange=page.locator('#slider-range span').first()
   const maxRange=page.locator('#slider-range span').nth(1)

   const amount=page.locator('#amount')

   await minRange.focus()
   await page.keyboard.press('Home')

   await maxRange.focus()
   await page.keyboard.press('End')

   for(let i=0; i<200; i++){
    const currentValue= await amount.inputValue()
    const minValue=currentValue.split('-')[0]
    if(minValue==='$200'){
      break
    }
    await minRange.press('ArrowRight')
   }


   for(let i=0; i<200; i++){
    const currentValue=await amount.inputValue()
    const maxValue= currentValue.split('-')[1]
    if(maxValue==='$300'){
      break
    }
    await maxRange.press('ArrowLeft')
   }
    await expect(amount).toHaveValue('$200 - $300');
})
