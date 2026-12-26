import {test, expect} from '@playwright/test'

test('Lazy loading page',async({page})=>{
  await  page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500')

  let PreviousPage=0

  while(true){
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    await page.waitForTimeout(2000)

    const currentHeight= await page.evaluate(()=>{return document.body.scrollHeight})
    console.log('Current page',currentHeight)

    console.log('----------')
    console.log(`Previous Height, ${PreviousPage}`)
    console.log(`Current Height, ${currentHeight}`)

    if (currentHeight===PreviousPage){
      break
    }
    PreviousPage= currentHeight
    }

    console.log('---- You reached the last page ----')
})