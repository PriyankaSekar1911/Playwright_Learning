import {test, expect} from "@playwright/test"

test.describe(async()=>{
  const URL="https://sdetqa.vercel.app/autoplay"
  test.beforeEach(async({page})=>
  {
      await page.goto(URL)
     
  })

  test.afterEach(async({page})=>{
    await page.close()
  })

  test("Page load validation",async({page})=>{
    await expect(page).toHaveURL(URL)
    await expect(page.getByText('AutoPlay')).toBeVisible()
  })

  test("Inputfield Validation",async({page})=>{
    const nameField=page.getByLabel('Full name')
    const EmailField=page.getByLabel('Email')
    const PhoneField=page.getByLabel('Phone')
    const AddressField=page.getByLabel('Address')

    await expect(nameField).toBeVisible()
    await expect(nameField).toBeEditable()
    await nameField.fill('Priyanka')
    await expect(nameField).toHaveValue('Priyanka')
    await expect(nameField).toHaveAttribute('maxlength','15')

     await expect(EmailField).toBeVisible()
    await expect(EmailField).toBeEditable()
    await EmailField.fill('Priyanka@gmail.com')
    await expect(EmailField).toHaveValue('Priyanka@gmail.com')

     await expect(PhoneField).toBeVisible()
    await expect(PhoneField).toBeEditable()
    await PhoneField.fill('+91 9876543210')
    await expect(PhoneField).toHaveValue('+91 9876543210')

     await expect(AddressField).toBeVisible()
    await expect(AddressField).toBeEditable()
    await AddressField.fill('123 Davidson avenue/n somerset NewJersey')
    await expect(AddressField).toHaveValue('123 Davidson avenue/n somerset NewJersey')
    })
test('Gender Radio Button validation',async({page})=>{
  const male=page.getByLabel('Male',{exact:true})
  const female=page.getByLabel('Female',{exact:true})

  await female.check()
  await expect(female).toBeChecked()
  await expect(male).not.toBeChecked()
})

test("Checkbox Validation",async({page})=>
{

  //sunday checkbox
  const Sun=page.getByRole('checkbox',{name:'Sun'})
  await Sun.check()
  await expect(Sun).toBeChecked()

  const allDays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
  for(const Days of allDays){   
    const CheckBox=page.getByLabel(Days)
    await CheckBox.check()
    await expect(CheckBox).toBeChecked()

  }

   /* const Check=allDays.map((day)=>
   return page.getbylable(day) )

   for (const Checkbox for allDays){
    await CheckBox.check()
    await expect(CheckBox).toBeChecked()
   }
 */
//uncheck Fri,Sat,Sun
   for (const dayy of ['Fri','Sat','Sun']){
    const Fewbox= page.getByLabel(dayy)
    await Fewbox.uncheck()
    await expect(Fewbox).not.toBeChecked()
   }
   //Toggle Box
   for (const day of allDays){
    const toggleBox=page.getByLabel(day)
    if(await toggleBox.isChecked()){
      await toggleBox.uncheck()
      await expect(toggleBox).not.toBeChecked
    }
    else{
      await toggleBox.check()
      await expect(toggleBox).toBeChecked()
    }
   }

   //Select checkboxes using index (1,3,6 → Tue, Thu, Sun)	
   const CheckBox = page.locator("input[type='checkbox']");
   const index=[1,3,6]
   for(const i of index){
    await CheckBox.nth(i).check()
    await expect(CheckBox.nth(i)).toBeChecked()
   }

   const Fri=page.getByLabel('Fri')
   await Fri.check()
   await expect(Fri).toBeChecked()
})
//Submit button validation
test("Submit button validation",async({page})=>{
  const submitButton=page.getByRole('button',{name:'Submit'}).first()
  await expect(submitButton).toBeVisible()
  await submitButton.click()
  await expect(submitButton).toBeEnabled()
})

test('Empty form submission should show Error',async({page})=>{
  const FullName= page.getByLabel('Full name')
  const Email=page.getByLabel('Email')
  const phone=page.getByLabel('Phone')
  const Address=page.getByLabel('Address')
  const submitButton=page.getByRole('button',{name:'Submit'}).first()
  const errorMsg=page.locator('#formErrors')

  await FullName.fill('')
  await Email.fill('')
  await phone.fill('')
  await Address.fill('')
  
  await submitButton.click()

  await expect(errorMsg).toBeVisible()
  await expect(errorMsg).toContainText('Please fix the following:')
})

test('Invalid email error verification',async({page})=>
{
  const Email=page.getByLabel('Email')
  await Email.fill('abc.com')

  const submitButton=page.getByRole('button',{name:'Submit'}).first()
  await submitButton.click()

  const emailError=page.locator('#formErrors')
  await expect(emailError).toContainText('Please enter a valid email address.')
})

test('Full name max length verifaction',async({page})=>{
   const FullName= page.getByLabel('Full name')

   await FullName.fill('ABCDEFGHIJ1234567')
   await expect(FullName).toHaveValue('ABCDEFGHIJ12345')
   await  expect(FullName).toHaveValue(/.{15}/)
})

test ('Error validation trying Alphabets in phone field',async({page})=>{
  const phone=page.getByLabel('Phone')
  await phone.fill('98765abced54545')
  await expect(phone).toHaveValue(/^[^A-Za-z]*$/)
})
})
//^ start from [^A-Za-z]- not alphabets  * means zero ocurence of alpha, $ end of the string, ^ is starting


