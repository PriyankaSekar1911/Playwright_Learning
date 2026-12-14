import {test, expect} from '@playwright/test'

test('Demo flight booking with the Lowest Price',async({page})=>{
 await page.goto('https://blazedemo.com/')

await page.locator("select[name='fromPort']").selectOption('Boston')
    await page.locator("select[name='toPort']").selectOption('London')
    await page.locator("input[type='submit']").click()

//Finding Lowest Flight Ticket
const rows= page.locator('table.table tbody tr')
const rowCount=await rows.count()
console.log('Number of available flights',rowCount)
expect(rowCount).toBeGreaterThan(0)

const Prices=[]
for(let i=0; i<rowCount; i++){
  const Price =await rows.nth(i).locator('td').nth(5).innerText()
   Prices.push(Price)}

console.log('Prices of Flight', Prices)
const SortedPrices=[...Prices].sort()
const LowestPrice=SortedPrices[0]
console.log('Lowest Price: ',LowestPrice)

for(let i=0; i<rowCount; i++){
  const Price = await rows.nth(i).locator('td').nth(5).innerText()
  if(Price===LowestPrice){
    await rows.nth(i).locator("td input[type='submit']").click()
break
  }
}

//Filling the details


await page.locator('#inputName').fill('John')
await page.locator('#address').fill('1403 American Beauty Ln');
  await page.locator('#city').fill('Columbus');
  await page.locator('#state').fill('OH');
  await page.locator('#zipCode').fill('43240');
  await page.locator("#cardType").selectOption("American Express")
  await page.locator('#creditCardNumber').fill('6789067345231267');
  await page.locator('#creditCardMonth').fill('10');  
  await page.locator('#creditCardYear').fill('2024'); 
  await page.locator('#nameOnCard').fill('John Canedy');

  await page.locator("input[value='Purchase Flight']").click()

  const ConText= await page.locator('h1').textContent()
  console.log("Confirmation Text", ConText)
  expect(ConText).toContain('Thank you for your purchase today!')

 await page.waitForTimeout(3000)
  page.close()

})

/* 
OUTPUT:

Number of available flights 5
Prices of Flight [ '$472.56', '$432.98', '$200.98', '$765.32', '$233.98' ]
Lowest Price:  $200.98
Confirmation Text Thank you for your purchase today!
  1 passed (10.0s)

  */