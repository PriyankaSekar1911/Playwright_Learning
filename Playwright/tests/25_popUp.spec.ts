import {test, expect} from '@playwright/test'

test('popup Handling',async({page})=>{
  await page.goto('https://sdetqa.vercel.app/autoplay.html')

  await page.locator('#PopUp').click()

  const Popup=page.locator('#inlinePopup')
  await expect(Popup).toBeVisible()
  
  await expect(Popup.getByRole('heading', { name: 'Be always in touch' })).toBeVisible();

  await Popup.getByRole('button',{name:'Yes'}).click()
  await expect(Popup).toBeHidden()

})

test.describe('Alerts Handling',()=>{
  test.beforeEach('Navigate to the File Upload page', async ({ page }) => {
        await page.goto("https://sdetqa.vercel.app/autoplay.html");
        await expect(page.getByText('AutoPlay')).toBeVisible();
      })

    test('Simple Alert',async({page})=>{
      page.on('dialog',(dialog)=>{
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toContain('Simple alert!')
        dialog.accept()
      })
      await page.getByRole('button',{name:'Simple'}).click()
    })

    test('Confirm Alert',async({page})=>{
        page.on('dialog',(dialog)=>{
          expect (dialog.type()).toBe('confirm')
          expect(dialog.message()).toContain('Confirm?')
          dialog.dismiss()
        })
       await page.getByRole('button',{name:'Confirm'}).click()
    })


    
    test('Prompt Alert',async({page})=>{
      page.on('dialog',(dialog)=>{
        if(dialog.type()==='prompt'){
          dialog.accept('Welcome')
        }
        else if(dialog.type()==='alert'){
          dialog.accept()
        } })
         await page.getByRole('button',{name:'Prompt'}).click()
    })
})