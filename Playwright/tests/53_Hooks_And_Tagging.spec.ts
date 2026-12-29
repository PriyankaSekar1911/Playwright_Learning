import{test,expect} from '@playwright/test'

test.beforeAll(async()=>{
   console.log('Test Execution started')
})

test.afterAll(async()=>{
  console.log('Test is completed')
})

test.beforeEach(async({page})=>{
   await page.goto('https://www.google.com/');
})

test.afterEach(async({page})=>{
  await page.close()
})
test.describe(async()=>{
test('@sanity @regression testing the title of the page',async({page})=>{
   await expect(page).toHaveTitle('Google');

})

test('Checking the page URL',{tag:'@sanity'},async({page})=>{
  await expect(page).toHaveURL(/google/);
})

test('Checking Googles devices',{tag:'@regression'},async({page})=>{
  await page.locator("text='Store'").click();
  await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');
})

test('Checking',{tag:['@sanity','@regression']},async({page})=>{
  await page.locator("text='Store'").click();
  await expect(page.locator("text='Popular on the Google Store.'")).toBeVisible()
})
})

// npx playwright test tests/53_Hooks_And_tagging.spec.ts --project=chromium --grep "@sanity"
// npx playwright test tests/53_Hooks_And_tagging.spec.ts --project=chromium --grep "@regression"
// npx playwright test tests/53_Hooks_And_tagging.spec.ts --project=chromium --grep "(?=.*@regression)(?=.*@sanity)"
//npx playwright test tests/53_Hooks_And_tagging.spec.ts --project=chromium --grep "@regression|@sanity"
//npx playwright test tests/53_Hooks_And_tagging.spec.ts --project=chromium --grep "@sanity" --grep-invert "@regression"