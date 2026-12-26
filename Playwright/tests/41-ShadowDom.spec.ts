import {test, expect} from '@playwright/test'

test('Shadom dom',async({page})=>{
  await page.goto('https://sdetqa.vercel.app/autoplay')

  await expect(page.getByText('Shadow DOM')).toBeVisible()

  const shadowHost=page.locator('#shadow_host')
  await expect(shadowHost).toBeVisible()

  await expect(shadowHost.getByText('Mobiles')).toBeVisible()
  await expect(shadowHost.getByText('Laptops')).toBeVisible()

  const textBox= shadowHost.locator("input[type='text']")
  const CheckBox= shadowHost.locator("input[type='checkbox']")
  const fileUpload= shadowHost.locator("input[type='file']")
  const YoutubeLink= page.getByRole('link',{name:'Youtube'})
  const BlogLink=shadowHost.getByRole('link',{name:'Blog'})

  await textBox.fill('Welcome')
  await expect(textBox).toHaveValue('Welcome')

  await CheckBox.check()
  await expect (CheckBox).toBeChecked()

  await fileUpload.setInputFiles('C:/Playwright_Learning/Playwright/Uploads/Text1.txt')

  await expect(YoutubeLink).toBeVisible()
  await expect(YoutubeLink).toHaveAttribute('href','https://www.youtube.com/@sdetpavan/videos')

  await expect(BlogLink).toBeVisible()
  await expect(BlogLink).toHaveAttribute('href','https://www.pavantestingtools.com/')
})