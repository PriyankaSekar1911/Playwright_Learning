import{test , expect} from '@playwright/test'

const URL='https://demowebshop.tricentis.com/'
test('Inner Text vs Text content',async({page})=>{
  await page.goto(URL)

  const Product=page.locator('.product-title')

  const InnerText= await Product.nth(1).innerText()
  const TextContent =await Product.nth(1).textContent()
  console.log("Inner Text :",InnerText)
  console.log("Text Content:",TextContent)

  const TC=await Product.nth(1).textContent()
  if(TC!==null && TC!==undefined){
    console.log(TC.trim())
  }
  const TrimmedTextContent=InnerText?.trim()
  console.log("Trimmed Text Content:",TrimmedTextContent)
})

test("AllInnerText vs AllContentText",async({page})=>{
 await page.goto(URL)

  const Product=page.locator('.product-title')
  const ProductAll=await Product.all()

  const AllInnerText= await Product.allInnerTexts()
  const AllTextContent =await Product.allTextContents()
  console.log("All Inner Text :",AllInnerText)
  console.log("All Text Content:",AllTextContent)

  const TrimmedAllTextContent=AllTextContent.map((text)=>text?.trim())
  console.log("Trimmed All Text COntent",TrimmedAllTextContent)


  // With Innner Text and allInnertext


  console.log(await Product.nth(1).innerText())
  console.log(await ProductAll[1].innerText())
  console.log(await Product.nth(2).innerText())
  console.log(await ProductAll[2].innerText())
  console.log(await Product.nth(3).innerText())
  console.log(await ProductAll[3].innerText())

  console.log('Loop statement for Trimming:')
for (let prodall of ProductAll){
    console.log(await prodall.innerText())
}
})