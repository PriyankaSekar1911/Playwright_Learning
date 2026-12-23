import{test, chromium} from '@playwright/test'

test('Context creation',async()=>{
  const browser= await chromium.launch()

  const adminContext= await browser.newContext()
  const adminPage= await adminContext.newPage()

  const UserContext = await browser.newContext()
  const userPage= await UserContext.newPage()

  await adminPage.goto('https://www.saucedemo.com/')
  await adminPage.locator('#user-name').fill('standard_user')
  await adminPage.locator('#password').fill('secret_sauce')
  await adminPage.locator('#login-button').click()

  await userPage.goto('https://www.saucedemo.com/')
  await userPage.locator('#user-name').fill('visual_user')
  await userPage.locator('#password').fill('secret_sauce')
  await userPage.locator('#login-button').click()

  console.log("Both the USer logged In successfully")

  await UserContext.close()
  await adminContext.close()

  await browser.close()
})