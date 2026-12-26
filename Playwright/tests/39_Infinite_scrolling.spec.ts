import {test, expect} from '@playwright/test'
 test('Infinte scrolling',async({page})=>{
  await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500')

  test.slow()

  let bookFound=false
  let pageHeight=0

  while(true){
    const titles=await page.locator('#productsDiv h3').allTextContents()
    if(titles.includes('Team Habits')){
      console.log('Book Found')
      bookFound=true
      expect (bookFound).toBeTruthy()
      break
    }

    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    await page.waitForTimeout(3000)

    const currentheight=await page.evaluate(()=>{return document.body.scrollHeight})

    console.log('--------')
    console.log('Current page:',currentheight)
    console.log('Previos page:',pageHeight )

     if(currentheight===pageHeight){
      break
     }
     pageHeight=currentheight
  }

console.log('---Reached last page----')

  if(!bookFound){
    console.log('Book not found')
  }
 })