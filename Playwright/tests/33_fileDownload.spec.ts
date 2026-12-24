import{test, expect} from '@playwright/test'
import fs from 'fs'

test('File Download',async({page})=>{

  await page.goto('https://sdetqa.vercel.app/autoplay');
    await expect(page).toHaveURL(/autoplay/);

    const [download]= await Promise.all([
      page.waitForEvent('download'),
       page.locator('button', { hasText: 'Download File' }).click()
    ])
expect (download.suggestedFilename()).toContain('sample.txt')
    const downloadPath = `download/${download.suggestedFilename()}`

    await download.saveAs(downloadPath)

    // verifying the downloads

    const fileExists = fs.existsSync(downloadPath);
    expect(fileExists).toBeTruthy()

     // delete the file/ clean up the file indei the folder
        if (fileExists) {
            fs.unlinkSync(downloadPath)
        }
    
        await page.close()
    
})

test('Open Pdf',async({browser})=>{
  const context= await browser.newContext()
  const page= await context.newPage()
  await page.goto('https://sdetqa.vercel.app/autoplay');
    await expect(page).toHaveURL(/autoplay/);

    const [pdfpage]= await Promise.all([
      context.waitForEvent('page'),
       page.locator('button', { hasText: 'Open PDF' }).click()
    ])

    expect (pdfpage).toBeTruthy()
    await browser.close()
})

test('Open PDF', async ({ page }) => {

    await page.goto('https://sdetqa.vercel.app/autoplay');
    await expect(page).toHaveURL(/autoplay/);

    const [pdfPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator('button', { hasText: 'Open PDF' }).click(),
    ]);
    expect(pdfPage).toBeTruthy();

    await page.waitForTimeout(5000)
    await pdfPage.close();
});