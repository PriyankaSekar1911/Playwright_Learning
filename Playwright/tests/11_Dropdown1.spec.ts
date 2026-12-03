import {test , expect} from '@playwright/test'

const URL='https://sdetqa.vercel.app/autoplay.html'
test.describe('Verifying drop downs',async()=>{
test.beforeEach('Open URL', async({page})=>
{
  await page.goto(URL);
  await expect(page.getByText('AutoPlay')).toBeVisible()
})

test('Single select dropdown validation',async({page})=>{
  const countryDD=page.locator('#country')

  await expect(countryDD).toHaveValue('india')

  await countryDD.selectOption({label:'USA'})
  await expect(countryDD).toHaveValue('usa')

  await countryDD.selectOption({value:'uk'})
  await expect(countryDD).toHaveValue('uk')

  await countryDD.selectOption({index:3})
  await expect(countryDD).toHaveValue('germany')

  await countryDD.selectOption({label:'France',value:'france'})
  await expect(countryDD).toHaveValue('france')

  const countryOption=countryDD.locator('option')
  await expect(countryOption).toHaveCount(5)

  const optText=await countryOption.allTextContents()
  expect(optText).toContain('Germany')

  console.log('Country drop down options are: ')
  for(const opt of optText){
    console.log(opt)
  }
})

test('Multi select drop down',async({page})=>{
  const MultiSelect= page.locator('#colors')
  await expect(MultiSelect).toHaveValue('blue')

  await MultiSelect.selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}])
  await MultiSelect.selectOption([{value:'red'},{value:'green'},{value:'yellow'}])
  await MultiSelect.selectOption([{index:0},{index:2},{index:3}])

  await expect(MultiSelect).toHaveValues(['red','green','yellow'])
})

test('Sorted Drop down Verification',async({page})=>{
  const sortedDD=page.locator('#sorted option')
 
  const sortedDDText=await sortedDD.allTextContents()
  console.log('Values in the Fruits drop down: ', sortedDDText)

  const originalArray=sortedDDText
  const sortedArray=[...sortedDDText].sort()

  console.log('Original array is ',originalArray)
  console.log('Sorted array is',sortedArray)

  expect(originalArray).toEqual(sortedArray)

})
})