import{test , expect, Page} from '@playwright/test'
 
async function SelectDate(page:Page, targetYear: string, targetMonth:string, targetDate:string, isFuture?:boolean){

  while(true){
    const currentYear=await page.locator('.ui-datepicker-year').innerText()
    const currentMonth=await page.locator('.ui-datepicker-month').innerText()

    if(currentYear===targetYear && currentMonth ===targetMonth){
      break }
    if(isFuture){
        await page.locator('.ui-datepicker-next').click()
    }
    else{
        await page.locator('.ui-datepicker-prev').click()
    }
  }

  const date=page.locator('.ui-datepicker-calendar td').all()
  await page.locator('.ui-datepicker-calendar td',{hasText:targetDate}).first().click()
}

test('Date picker with Navigation',async({page})=>{
 await page.goto('https://sdetqa.vercel.app/autoplay.html')

 const dateInput= page.locator('#datepicker1')
 await expect (dateInput).toBeVisible()

 await dateInput.click()

 const targetYear='2026'
 const targetMonth='December'
 const targetDate='25'

 await SelectDate(page, targetYear, targetMonth, targetDate, true)
 await expect(dateInput).toHaveValue("12/25/2026") //mm/dd/yyyy

  await page.waitForTimeout(5000)
})