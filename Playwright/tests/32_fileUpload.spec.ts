import {test, expect} from '@playwright/test'

test.beforeEach('Open the page',async({page})=>{
  await page.goto('https://sdetqa.vercel.app/autoplay');
  await expect(page).toHaveURL(/autoplay/);
})
test.afterEach('Closing the page', async ({ page }) => {
  await page.close()
});

test('Single File Upload',async({page})=>{

  const SingleFileUpload= page.locator('#singleFileInput')
  const SingleFileButton = page.getByRole('button',{name:'Upload Single File'})
  const SinlgeFileUploadStatus= page.locator('#singleFileStatus')

  await SingleFileUpload.setInputFiles('C:/Playwright_Learning/Playwright/Uploads/Text1.txt')

  await SingleFileButton.click()
  await expect(SinlgeFileUploadStatus).toHaveText(/Single file selected: Text1.txt/)
})

test('Muliple File Upload',async({page})=>{
  const MultipleFileUpload= page.locator('#multipleFilesInput')
  const MultipleFileButton = page.getByRole('button',{name:'Upload Multiple Files'})
  const MultipleFileUploadStatus= page.locator('#multipleFilesStatus')

   await MultipleFileUpload.setInputFiles(['C:/Playwright_Learning/Playwright/Uploads/Text1.txt','C:/Playwright_Learning/Playwright/Uploads/Text2.txt'])

  await MultipleFileButton.click()
  await expect(MultipleFileUploadStatus).toHaveText(/Text1.txt/)  
  await expect(MultipleFileUploadStatus).toHaveText(/Text2.txt/)  
})
