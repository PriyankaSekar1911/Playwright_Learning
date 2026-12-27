import {test, expect} from  '@playwright/test'

const BASE_URL = 'https://demowebshop.tricentis.com';
const LOGIN_URL = 'https://demowebshop.tricentis.com/login';
const REGISTER_URL = 'https://demowebshop.tricentis.com/register';


//Page Assertion
test('Page Assertion: toHaveTitle',async({page})=>{
await  page.goto(BASE_URL)
await expect(page).toHaveTitle('Demo Web Shop')
})
test('Page Assertion: not.toHaveTitle',async({page})=>{
  await  page.goto(BASE_URL)
await expect(page).not.toHaveTitle('Random')
})
test('Page Assertion: toHaveURL',async({page})=>{
  await  page.goto(BASE_URL)
await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
})
test('Page Assertion: not.toHaveURL',async({page})=>{
  await  page.goto(BASE_URL)
await expect(page).not.toHaveURL('https://demowebshop.tricentis.com/login')
})

//Visibility Assertion
test('Visibility Assertion:toBeAttached',async({page})=>{
   await page.goto(REGISTER_URL);
  const registerButton = page.locator('#register-button');
  await expect(registerButton).toBeAttached();
})
test('Visibility Assertion:toBeVisible',async({page})=>{
   await page.goto(LOGIN_URL);
  const emailInput = page.locator('#Email');
  await expect(emailInput).toBeVisible();
});

test('Visibility Assertion:not.toBeVisible',async({page})=>{
    await page.goto(BASE_URL);
  const loginLink = page.locator('a[href="/login"]');
  const loginMessage = page.locator('text=Please login');
  await expect(loginLink).toBeVisible();
  await expect(loginMessage).not.toBeVisible();
})
test('Visibility Assertion:toBeHidden',async({page})=>{
   await page.goto(LOGIN_URL);
  const emailLabel = page.locator('label[for="Email"]');
  const validationMessage = page.locator('#password-validation');
  await expect(emailLabel).toBeVisible();
  await expect(validationMessage).toBeHidden();
})

//State Assertion
test('State Assertion:toBeEnabled',async({page})=>{
   await page.goto(LOGIN_URL);
  const loginButton = page.locator('input[value="Log in"]');
  await expect(loginButton).toBeEnabled();
})
test('State Assertion:toBeDisabled',async({page})=>{
   await page.goto(REGISTER_URL);
  const registerButton = page.locator('#register-button');
  const disabledElement = page.locator('[disabled]').first();
  if (await disabledElement.count() > 0) {
    await expect(disabledElement).toBeDisabled();
  }
})
test('State Assertion:toBeChecked',async({page})=>{
   await page.goto(LOGIN_URL);
  const rememberMeCheckbox = page.locator('#RememberMe');
  await rememberMeCheckbox.check();
  await expect(rememberMeCheckbox).toBeChecked();
})
test('State Assertion:not.toBeChecked',async({page})=>{
   await page.goto(LOGIN_URL);
  const rememberMeCheckbox = page.locator('#RememberMe');
  await rememberMeCheckbox.uncheck();
  await expect(rememberMeCheckbox).not.toBeChecked();
})
test('State Assertion:toBeFocused',async({page})=>{
    await page.goto(LOGIN_URL);
  const emailInput = page.locator('#Email');
  await emailInput.focus();
  await expect(emailInput).toBeFocused();
})
test('State Assertion:toBeEditable',async({page})=>{
   await page.goto(LOGIN_URL);
  const emailInput = page.locator('#Email');
  await expect(emailInput).toBeEditable();
})

//Text Assertion
test('Text Assertion:toContainText',async({page})=>{
  await page.goto(LOGIN_URL);
  const return_cutomer = page.locator("div[class='returning-wrapper'] strong");
  await expect(return_cutomer).toContainText('Customer');//partial match
})
test('Text Assertion:toHaveText',async({page})=>{
   await page.goto(REGISTER_URL);
  const heading = page.locator('h1');
  await expect(heading).toHaveText('Register');
})
test('Text Assertion:toHaveValue',async({page})=>{
    await page.goto(LOGIN_URL);
  const emailInput = page.locator('#Email');
  await emailInput.fill('test@example.com');
  await expect(emailInput).toHaveValue('test@example.com');
})
test('Text Assertion:toHaveValues',async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay");
  const colors = page.locator('#colors');
   await colors.selectOption(["Red", "Green"]);
  await expect(colors).toHaveValues(["red","green"]);
})

//Attributes and Properties
test('Attributes Assertion:toContainClass',async({page})=>{
   await page.goto(LOGIN_URL);
  const loginButton = page.locator('input[value="Log in"]');
  await expect(loginButton).toContainClass('button-1');
})
test('Attributes Assertion:toHaveClass',async({page})=>{
  await page.goto(REGISTER_URL);
  const registerButton = page.locator('#register-button');
  await expect(registerButton).toHaveClass('button-1 register-next-step-button');
})
test('Attributes Assertion:toHaveAttribute',async({page})=>{
   await page.goto(LOGIN_URL);
  const loginButton = page.locator('input[value="Log in"]');
  await expect(loginButton).toHaveAttribute('type', 'submit');
})

test('Attributes Assertion:toHaveCss',async({page})=>{
   await page.goto(BASE_URL);
  const header = page.locator('.header-logo a');
  await expect(header).toHaveCSS('font-size', '12px');
})
test('Attributes Assertion:toHaveID',async({page})=>{
  await page.goto(REGISTER_URL);
  const registerButton = page.locator('#register-button');
  await expect(registerButton).toHaveId('register-button');
})

//Count Assertion
test('CountAssertion:toHaveCount',async({page})=>{
  await page.goto(BASE_URL);
  const products = page.locator('.product-item');
  const count = await products.count();
  await expect(products).toHaveCount(count);
})

//Role Assertion
test('Role Assertion:toHaveRole',async({page})=>{
    await page.goto(LOGIN_URL);
  const loginButton = page.locator('input[value="Log in"]');
  await expect(loginButton).toHaveRole('button');
})

test('Role Assertion:toHaveRoleWithLink',async({page})=>{
  await page.goto(BASE_URL);
  // Get the registration link
  const registerLink = page.locator('a[href="/register"]');
  // Assert that the element has the 'link' role
  await expect(registerLink).toHaveRole('link');
})

