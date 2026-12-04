//close the login page
//autosuggetsion, verify and count and count 5th element
//smartphones- type
import { test, expect } from "@playwright/test";

test("Handle Autosuggest Dropdown", async ({ page }) => {

    // Navigate to Flipkart
    await page.goto("https://www.flipkart.com/");
  //need to give manual timeout for these kind of pages, so that it will load
  await page.waitForTimeout(5000)

const closeButton= page.getByText('✕', { exact: true })
if(await closeButton.isVisible()){
  await closeButton.click()
}

const SearchButton=page.locator('input[name="q"]').first()
await expect(SearchButton).toBeVisible()
await expect(SearchButton).toBeEditable()

await SearchButton.fill('Smart')
await page.waitForTimeout(3000)

//HiddenOption
const Options=page.locator('ul>li')
await expect(Options.first()).toBeVisible()

const CountOption= await Options.count()
console.log("The Items in the hidden dropdown is:",CountOption)

//Printing 5th element
 if(CountOption>5){
  console.log("6th Element in the option",await Options.nth(5).innerText())
 }


 console.log("Printing all the elements: ")
 for(let i=0; i<CountOption;i++){
  console.log(await Options.nth(i).allInnerTexts())
  }
 
  let OptionSelect=false
  for(let i=0; i<CountOption;i++){
    const Opt=(await Options.nth(i).innerText()).trim()
    if(Opt.includes('smartphone')){
      await Options.nth(i).click()
      OptionSelect =true;
      break;
      console.log("Option text:", Opt)
    }
  }
  
  expect(OptionSelect).toBeTruthy()

  await page.waitForTimeout(3000)
//Verifying URL
  await expect(page).toHaveURL(/smartphone/i)

  await expect(SearchButton).toHaveValue(/smartphone/i)

  
  })