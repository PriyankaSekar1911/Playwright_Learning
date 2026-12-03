import {test,expect} from '@playwright/test'

const URL='https://www.bstackdemo.com/'
test('List the products from Low to High prices',async({page})=>{
  await page.goto(URL)
  const Logo=page.getByAltText('logo')
  await expect(Logo).toBeVisible()
  //FIltering Lowest to Highest in Drop down
  const dropdown= page.locator('div.sort>select')
  await expect(dropdown).toBeVisible()
  await expect(dropdown).toBeEditable()
  
  await dropdown.selectOption({label:'Lowest to highest'})

  await page.waitForTimeout(3000);

  //get name and price for products
  const productName=page.locator('p.shelf-item__title')
  const productPrice=page.locator('div .val')

  const Name=await productName.allInnerTexts()
  const Price=await productPrice.allInnerTexts()

   expect(Name.length).toBe(Price.length)

   console.log("Details of the products from Low to high: ")

   for(let i=0;i<Name.length;i++){
    console.log(`Name of the product: ${Name[i]}, Price: ${Price[i]}`)}

     console.log(`Lowest price item: ${Name[0]} and ${Price[0]}`)
     console.log(`Highest price item: ${Name[Name.length-1]} and ${Price[Price.length-1]}`) 

   
  })


