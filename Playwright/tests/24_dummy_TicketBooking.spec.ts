import {test , expect , Page} from "@playwright/test"

async function selectDatePicker(page:Page, dateInputSelector:string , TargetDate:Date){

  await page.locator(dateInputSelector).click()
  await expect(page.locator('select[aria-label="Select year"]')).toBeVisible()
  const MonthValue=TargetDate.getMonth().toString()
  const yearValue=TargetDate.getFullYear().toString()
  const DateValue=TargetDate.getDate().toString()

  await page.locator('select[aria-label="Select year"]').selectOption(yearValue)
  await page.locator('select[aria-label="Select month"]').selectOption(MonthValue)
  await page.locator('table.ui-datepicker-calendar td a',{hasText:DateValue}).first().click()

}

async function SelectDOB(page:Page, birthdate:Date){
  await selectDatePicker(page,'#dob',birthdate)
}

async function selectTravelDate(page:Page, dateInputSelector:string,travelDate:Date) {
  await selectDatePicker(page,dateInputSelector,travelDate)
}

test.describe('Dummy Flight Booking',()=>{
  test('Dynamic flight booking Ticket with date picker',async({page})=>{

    const DOB=new Date('2000-11-19')
    const DepartureDate= new Date()
    DepartureDate.setDate(DepartureDate.getDate()+30)

    const ReturnDate = new Date(DepartureDate)
    ReturnDate.setDate(ReturnDate.getDate()+10)

     await page.goto('https://www.dummyticket.com/dummy-ticket-for-visa-application/');
    await expect(page).toHaveTitle(/Dummy ticket/);
    await expect(page.locator('#place_order')).toBeVisible();

    //Dummy ticket for Visa Application
    await page.locator('#product_549').check()
    await expect(page.locator('#product_549')).toBeChecked()

    //Passengers Details
    await page.locator('#travname').fill('John')
    await page.locator('#travlastname').fill('Kenedy')
    await SelectDOB(page, DOB)
    await page.locator('#sex_1').check()
    await expect(page.locator('#sex_1')).toBeChecked()

    //Travel Details
    await page.locator('#traveltype_2').check()
    await page.locator('#fromcity').fill('Bangalore')
    await page.locator('#tocity').fill('Hyderabad')
    await selectTravelDate(page, '#departon', DepartureDate)
    await selectTravelDate(page, '#returndate', DepartureDate)

    await expect(page.locator('#travname')).toHaveValue('John')
    await expect(page.locator('#travlastname')).toHaveValue('Kenedy')
    

    //Billing Details
    await page.locator('#billing_email').fill('abc@gmail.com')
    await page.locator('#billing_country').selectOption('IN')
    await page.locator('#billing_address_1').fill('300 Church street')
    await page.locator('#billing_city').fill('Bengaluru')
    await page.locator('#billing_state').selectOption('KA')
    await page.locator('#billing_postcode').fill('456456')
    await page.locator('#billing_phone').fill('9876543210')

    await expect(page.locator('#billing_email')).toHaveValue('abc@gmail.com')
    await expect(page.locator('#billing_country')).toHaveValue('IN')
    await expect(page.locator('#billing_address_1')).toHaveValue('300 Church street')
    await expect(page.locator('#billing_city')).toHaveValue('Bengaluru')
    await expect(page.locator('#billing_state')).toHaveValue('KA')
    await expect(page.locator('#billing_postcode')).toHaveValue('456456')
    await expect(page.locator('#billing_phone')).toHaveValue('9876543210')

    //Product Name
    const Productname=page.locator('.product-details')
    await expect (Productname).toHaveText('Dummy ticket for Visa Application')

    const ProductPrice=page.locator('.shop_table.woocommerce-checkout-review-order-table tfoot tr:nth-child(2) td')
    await expect(ProductPrice).toHaveText("₹1,200")

    const placeOrderButton = page.locator('#place_order');
    await expect(placeOrderButton).toBeVisible();
    await expect(placeOrderButton).toBeEnabled();
    await placeOrderButton.click();

     await expect(page).toHaveTitle("Payment Page");
     
})
})