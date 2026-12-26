import{test, expect} from'@playwright/test'

const URL='https://sdetqa.vercel.app/autoplay'
test('OuterFrame',async({page})=>{
  await page.goto(URL)
  const outerframe= page.locator('iframe').first().contentFrame()
  const inputbox= outerframe.frameLocator('iframe').locator('#innerInput')
  await inputbox.fill('Welcome')
  await expect(inputbox).toHaveValue('Welcome')

})

test('iFrame External',async({page})=>{
  await page.goto(URL)

  let pwlocator=page.locator('iframe').nth(1)

  await expect(pwlocator).toHaveAttribute('src','https://playwright.dev/')
  let innerframe=pwlocator.contentFrame()
  await expect((innerframe).getByAltText('Playwright logo').first()).toBeVisible()
})
