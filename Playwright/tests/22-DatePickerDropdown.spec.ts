 import {test, expect, Page} from '@playwright/test'
 
async function DateSelect(page:Page, targetYear: string, targetMonth:string, targetDate:string){
  
    const yearDD= page.locator('select.ui-datepicker-year')
    await yearDD.selectOption({label:targetYear})
    const MonthDD= page.locator('select.ui-datepicker-month')
    await MonthDD.selectOption({label:targetMonth})

    const allDates= await page.locator('table.ui-datepicker-calendar a').all()

    await page.locator('table.ui-datepicker-calendar a',{hasText:targetDate}).first().click()
    
  }
test('Date Picker with dropdown in the Month  and year',async({page})=>{

  await page.goto('https://sdetqa.vercel.app/autoplay.html')

  const dateOption=page.locator('#datepicker2')
   await dateOption.click()

  const Year='2027'
  const Month='Mar'
  const Date='22'

  await DateSelect(page,Year,Month,Date)

  await expect(dateOption).toHaveValue('22/03/2027')
  

}) 

 


 

