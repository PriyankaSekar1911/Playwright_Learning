import {test, expect} from '@playwright/test'

const URL="https://sdetqa.vercel.app/autoplay"
test('Static Table Validation: ',async({page})=>{

  //1. Count number of rows in the table → Expected: 4 
  await page.goto(URL)

  await expect(page.locator('.logo')).toBeVisible()
  const Table= page.locator("table").first()
  const Rows=Table.locator('tbody tr')
  const RowCount=await Rows.count()
  console.log('Row count is: ',RowCount)
  await expect(Rows).toHaveCount(4)

//2. Count number of columns in the table → Expected: 5 
 const Column= Rows.nth(0).locator('td')
 const columnCount=await Column.count()
 console.log('Column count is: ',columnCount)
  await expect(Column).toHaveCount(5)

//3. Read all data from 3rd row (index 2 → 3rd row excluding header) → Expected: Keyboard | Electronics | $79 | 0 | Out of Stock 
const ThirdRowData = Rows.nth(2)
console.log("Third Row Data:", await ThirdRowData.innerText())
await expect (ThirdRowData).toContainText('Keyboard\tElectronics\t$79\t0\tOut of Stock')


// 4. Read all data from the table (excluding header) → Expected: 4 rows of product data 

const TableData:string[][]=[]
const Header= await Table.locator('thead').allInnerTexts()
console.log("Header: ",Header)
for(let r=0; r<RowCount; r++){
  const cellval=await Rows.nth(r).locator('td').allInnerTexts()
   TableData.push(cellval)
console.log(`Row ${r+1}: ${cellval}`)
}
// 5. Print all product names → Expected: Laptop, Mouse, Keyboard, Monitor 

const ProductName=[]
for(let r=0; r<RowCount; r++){
  const ProdName= TableData[r][0]
  ProductName.push(ProdName)
 }
  console.log(`Product Name: ${ProductName}`)

// 6. Print products where Stock = 0 → Expected: Keyboard 
const outOfStock=[]
for(let r=0; r<RowCount; r++){
  if(TableData[r][3]==='0'){
    outOfStock.push(TableData[r][0])
  }
 }
 console.log('Out of stock item: ',outOfStock)
 expect(outOfStock).toEqual( [ 'Keyboard' ])

// 7. Print products where Status = "In Stock" → Expected: Laptop, Mouse, Monitor 
const InStock=[]
for(let r=0; r<RowCount; r++){
  if(TableData[r][3]!=='0'){
    InStock.push(TableData[r][0])    
  }
}
console.log('InstockItems are: ',InStock)
expect(InStock).toEqual([ 'Laptop', 'Mouse', 'Monitor' ])
// 8. Count number of products "In Stock" → Expected: 3 
// 9. Count number of products "Out of Stock" → Expected: 1 

expect(outOfStock).toHaveLength(1)
expect(InStock).toHaveLength(3)
// 10. Get price of a specific product (e.g., Mouse) → Expected: $29

const MousePrice=[]
for(let r=0; r<RowCount; r++){
  if(TableData[r][0]==='Mouse'){
    MousePrice.push(TableData[r][2])
  }
}
console.log("Proce of Mouse: ",MousePrice)

//11. Calculate total price of all products → Expected: 999 + 29 + 79 + 349 = 1456 
let TotalPrice=0
for(let r=0; r<RowCount; r++){
  TotalPrice+= Number(TableData[r][2].replace('$',''))
}
console.log("Totalprice: ",TotalPrice)
expect(TotalPrice).toBe(1456)


// 12. Find product with highest price → Expected: Laptop ($999) 
// 13. Find product with lowest price → Expected: Mouse ($29) 
let minValueProduct=Number((TableData[0][2]).replace('$',''))
let maxValueProduct=Number((TableData[0][2]).replace('$',''))
for(let r=1; r<RowCount; r++){
  let Price=Number((TableData[r][2]).replace('$',''))
  if(minValueProduct>Price){
    minValueProduct=Price
  }
  if(maxValueProduct<Price){
    maxValueProduct=Price
  }}

  console.log("Maxmum Price: ", maxValueProduct)
  console.log("Minimum Price : ", minValueProduct)
  expect(minValueProduct).toBe(29)
  expect(maxValueProduct).toBe(999)

// 14. Print products with price greater than $100 → Expected: Laptop, Monitor

const ProductMoreThan100=[]
for(let r=0; r<RowCount;r++){
  const HR=Number((TableData[r][2]).replace('$',''))
  if(HR>100){
    ProductMoreThan100.push(TableData[r][0])
  }}
  console.log("Highest Price Product: ",ProductMoreThan100)
  expect(ProductMoreThan100).toEqual([ 'Laptop', 'Monitor' ])
})