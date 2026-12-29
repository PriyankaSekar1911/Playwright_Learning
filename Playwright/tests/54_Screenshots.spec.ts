import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://playwright.dev/');
});
test('Viewport Screenshot', async ({ page }) => {
  await page.screenshot({path: 'screenshots/01-viewport.png'});
});

test('ViewPortscreenshot with full screen',async({page})=>{
  await page.screenshot({path:'screenshots/02-fullViewPort.png',fullPage:true})
})

test('JPG screenshot',async({page})=>{
  await page.screenshot({path:'screenshots/03-jpeg.jpg',type:'jpeg',quality:70})
})

test('Clip',async({page})=>{
  await page.screenshot({path:'screenshots/04-Clip.png',clip:{x:100,y:100,width:400,height:700}})
})

test('Element screenshot',async({page})=>{
const logo=page.locator('.navbar__brand')
await logo.screenshot({path:"screenshots/05-ElementScreenshot.png"})
})

test('Scroll and Screenshot',async({page})=>{
  await page.evaluate(()=>window.scrollBy(0,600))
  await page.screenshot({path:'screenshots/06-ScrollingScreenshot.png'})
})

test('Masking',async({page})=>{
  
  const searchBox = page.locator('.DocSearch-Button');
  await page.screenshot({
    path:'screenshots/07-Marking search bar Screenshot.png',
    mask:[searchBox]
  })
})

test('Hide caret',async({page})=>{
   await page.keyboard.press('/')
   await page.screenshot({
    path:'screenshots/08-HideCaret.png',
    caret:'hide'
   })
})

test('Hide background',async({page})=>{
  await page.screenshot({
    path:'screenshots/09-Hiding background.png',
    omitBackground:true
  })
})

test('Disabling Animation',async({page})=>{
  await page.screenshot({
    path:'screenshots/10-Disabling Animation.png',
    animations:'disabled'
  })
})

//full page+mask+Disabling animation

test('Multiple options screenshots',async({page})=>{
   const searchBox = page.locator('.DocSearch-Button');
   await page.screenshot({
    path:'screenshots/11-Multiple options.png',
    fullPage:true,
    mask:[searchBox],
    animations:'disabled'
   })
})
test('Dynamic name screenshot',async({page},testInfo)=>{
  const timestamp= Date.now()
  let filepath=`screenshots/${testInfo.title}_${timestamp}.png`
  await page.screenshot({path:filepath})
})

test('Buffering data',async({page},testInfo)=>{

   const imageBuffer = await page.screenshot();
  console.log(`Buffer Size = ${imageBuffer.length} bytes`);
});


test('Attach Screenshot to Report',async({page},testInfo)=>{
  const screenshot=await page.screenshot()
  await testInfo.attach('Home screen',{
    body:screenshot,
    contentType:'image/png'
  })
})

test('Attach saved screenshot',async({page},testInfo)=>{
  const filename=`screenshots/home_${Date.now()}.png`
  await page.screenshot({path:filename})
  await testInfo.attach('HTML Report',{
    path:filename,
    contentType:'image/png'  
  })
})