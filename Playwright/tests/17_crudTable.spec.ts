import {test, expect} from '@playwright/test'

const URL="https://sdetqa.vercel.app/autoplay.html"

test.describe('Crud Table ',()=>{
             
test('Validating Crud Table',async({page})=>{
  await page.goto(URL)
  const CrudHeading= page.locator('h3',{hasText:'Web Table with CRUD'})
  await expect(CrudHeading).toBeVisible()


  //Validating the header
  const CrudTable=page.locator('#dynamicTable')
  await expect(CrudTable.locator('thead th')).toHaveText(
    ['#', 'Name','Role','Action'])
  

    //Validating the input fields
const NameInput=page.locator('#newName')
const RoleInput=page.locator('#newRole')

const AddButton=page.locator('button',{hasText:'Add'})
const DynamicButton=page.locator('button',{hasText:'+ Dynamic'})

const SearchBar=page.locator('input[placeholder="Search table..."]')

await expect(NameInput).toBeVisible()
await expect(RoleInput).toBeVisible()

await expect(AddButton).toBeVisible()
await expect(AddButton).toBeEnabled()

await expect(DynamicButton).toBeVisible()
await expect(DynamicButton).toBeEnabled()

await expect(SearchBar).toBeVisible()


//Validating default value in the table
const AliceRow=CrudTable.locator('tbody tr',{hasText:'Alice'})
const BobRow=CrudTable.locator('tbody tr',{hasText:'Bob'})

await expect(AliceRow).toBeVisible()
await expect(BobRow).toBeVisible()

await expect(CrudTable.locator('tbody tr')).toHaveCount(2)


//Adding "Sam Tester"and Role:'QA Lead' expecting new value needs to be added
await NameInput.fill('Sam Tester')
await RoleInput.fill('QA Lead')

await expect(NameInput).toHaveValue('Sam Tester')
await expect(RoleInput).toHaveValue('QA Lead')

await AddButton.click()

await expect(CrudTable.locator('tbody tr',{hasText:"Sam"})).toBeVisible()
await expect(CrudTable.locator('tbody tr')).toHaveCount(3)


//Search for alice and Alice row should only visible and the others are hidden
await SearchBar.fill('Alice')
await expect(SearchBar).toHaveValue('Alice')

await expect(CrudTable).toHaveCount(1)
await expect(CrudTable.locator('tbody tr:visible')).toHaveCount(1)

await expect(BobRow).toBeHidden()


//clearing search button and validating all the rows are visble
await SearchBar.fill('')
await expect(SearchBar).toHaveValue('')

await expect((CrudTable).locator('tbody tr:visible')).toHaveCount(3)

await expect(BobRow).toBeVisible()
await expect(AliceRow).toBeVisible()

//Delete Bob row and confirm the dialog and count the row to be 2

page.once('dialog',dialog=>dialog.accept())
await BobRow.locator('button',{hasText:'Delete'}).click()

await expect(CrudTable.locator('tbody tr',{hasText:'Bob'})).toHaveCount(0)
await expect(CrudTable.locator('tbody tr:visible')).toHaveCount(2)

//Dynamic table will give new in name and dev in role
await DynamicButton.click()
await expect(DynamicButton).toBeEnabled()

await expect(CrudTable.locator('tbody tr',{hasText:'New'})).toBeVisible()
await expect(CrudTable.locator('tbody tr',{hasText:'Dev'})).toBeVisible()
await page.close()
})
})