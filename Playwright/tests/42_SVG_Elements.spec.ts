import {test, expect} from '@playwright/test'

test.describe('SVG',()=>{
  test.beforeEach('Navigating to the page',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay.html')
  })

  test.afterEach('Closing the page',async({page})=>{
    await page.close()
  })

  test('SVG shapes validation',async({page})=>{

    //shapes
    const circle= page.locator('svg circle')
    await expect(circle).toBeVisible()
    await circle.click()
   //colour
    const colour =await page.locator('svg circle').getAttribute('fill')
    expect(colour).toBe('DeepSkyBlue')
    //Attributes
    await page.locator('svg circle').getAttribute("circle[fill='DeepSkyBlue']")
    //id
    const rect= page.locator('#rect-shape')
    await expect(rect).toBeVisible()
    await rect.click()
   
    //count
    const svgCount=await page.locator('.shape').count()
     expect(svgCount).toBe(4)
  })


  test('Bar chart validation',async({page})=>{
    const bar= page.locator('svg').nth(1).locator('rect')
    const barCount= await (bar).count()
    const text=page.locator('svg').nth(1).locator('text')
    const textCount= await (text).count()

    expect(barCount).toEqual(textCount)

    for(let i=0; i<barCount; i++){
      const label=await text.nth(i).textContent()
      const Height=await bar.nth(i).getAttribute('height')

      console.log(`${label}:${Height}`)
    }

    let maxBarHeight=0
    for(let i=0; i<barCount;i++){
      const Height=Number(await bar.nth(i).getAttribute('height'))
      if(Height>maxBarHeight){
        maxBarHeight=Height
      }}
      expect (maxBarHeight).toBe(70)
  
  })
})