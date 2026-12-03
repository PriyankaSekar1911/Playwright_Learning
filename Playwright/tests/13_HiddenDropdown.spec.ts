import {test, expect} from '@playwright/test'

const URL='https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
test('Orange HRM demo App',async({page})=>{
  await page.goto(URL)

  const UserName= page.locator("input[name='username']")
  await UserName.fill('Admin')

  const PSW= page.locator("input[name='password']")
  await PSW.fill('admin123')

  const LoginButton=page.getByRole('button',{name:'Login'})
  await LoginButton.click()

  //PIM Visibility check
 await expect(page.getByRole('link',{name:"PIM"})).toBeVisible()
 await (page).getByRole('link',{name:"PIM"}).click()

 //Getting Jobs from the hidden dropdown
 
 await page.locator('.oxd-select-text-input').nth(2).click()
 const jobTitles = page.locator("div[role='option'] span")
 await expect(jobTitles.first()).toBeVisible()

 const JobCounts= await jobTitles.count()
 console.log(JobCounts)

 const JobNames=await jobTitles.allTextContents()
 console.log('Job titles', JobNames)

 for(let i=0; i<JobCounts; i++){
  const Job= jobTitles.nth(i)
  const jobname= await Job.textContent()
  console.log(jobname)

  if(jobname==="QA Engineer"){
    await Job.click()
    break
  } }
 
await expect(page.locator('.oxd-select-text-input').nth(2)).toHaveText("QA Engineer")


})