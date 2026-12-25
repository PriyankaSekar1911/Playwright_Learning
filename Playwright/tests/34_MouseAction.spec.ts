import {test, expect} from '@playwright/test'

test.beforeEach('Navigating to the page',async({page})=>{
   await page.goto('https://sdetqa.vercel.app/autoplay');
  await expect(page).toHaveURL(/autoplay/);
})

test('Toggle Button Handling',async({page})=>{
  const ToggleButton=page.locator('#toggleBtn')
  const OriginalToggleText= await ToggleButton.textContent()
  await ToggleButton.click()
  const SecondaryToggleText=await ToggleButton.textContent()
    expect(OriginalToggleText).not.toBe(SecondaryToggleText)

})

test('Right Click Option Handling',async({page})=>{
  const rightClickButton=page.locator('button',{hasText:'Right Click Me'})
  await rightClickButton.click({button:'right'})

  await page.waitForTimeout(3000)

  const allOptions=await page.locator('#customContextMenu button').allInnerTexts()
  console.log(allOptions)
  expect(allOptions).toEqual(['Edit', 'Cut', 'Copy', 'Paste', 'Delete', 'Quit'])

  let quitOption= page.locator('button',{hasText:'Quit'})
  await expect(quitOption).toBeVisible()
 
  page.on('dialog',(dialog)=>{
    expect(dialog.message()).toContain('Quit')
    dialog.accept()
  })
  await quitOption.click()
})

test('Hover me option',async({page})=>{
  const hoverButton=page.locator('span:has-Text("Hover me")')
  await hoverButton.hover()
  await expect (hoverButton).toBeVisible()

  console.log(await hoverButton.getAttribute('title'))
  expect (await hoverButton.getAttribute('title')) .toBe('This is a tooltip')

})

test('Doble click button Validation',async({page})=>{

  page.on('dialog',dialog=>{
    expect (dialog.message()).toContain('Double clicked!')
    dialog.accept()
  })
  await page.locator('button',{hasText:'Double click'}).dblclick()

})

test('Doble click copy option',async({page})=>{
  const field1=page.locator('#field1')
  const field2=page.locator('#field2')
  await field1.fill('Welcome')
  await page.locator('button',{hasText:'Copy Text'}).dblclick()
  await expect(field2).toHaveValue('Welcome')
})