// npm install xlsx - install
import {test, expect} from '@playwright/test'
import fs from 'fs'
//import {parse} from 'csv-parse/sync'
import * as XLSX from 'xlsx'

const excelPath='C:/Playwright_Learning/Playwright/testdata/data.xlsx'
const workBook=XLSX.readFile(excelPath)
const sheetName=workBook.SheetNames[0]
const workSheet=workBook.Sheets[sheetName]

const loginData:any=XLSX.utils.sheet_to_json(workSheet)
console.log('Login data: ',loginData)

test.describe('Login data driven test', async()=> {

    for (const { email, password, validity } of loginData) {
            test(`Login test with email: "${email}" and password: "${password}"`, async ({ page }) => {
                await page.goto('https://demowebshop.tricentis.com/login');

                // Fill login form
                await page.locator('#Email').fill(email);
                await page.locator('#Password').fill(password);
                await page.locator('input[value="Log in"]').click();

                if (validity.toLowerCase() === 'valid') {
                    // Assert logout link is visible - indicates successful login
                    const logoutLink = page.locator('a[href="/logout"]');
                    await expect(logoutLink).toBeVisible({ timeout: 5000 });
                } else {
                    // Assert error message is visible
                    const errorMessage = page.locator('.validation-summary-errors');
                    await expect(errorMessage).toBeVisible({ timeout: 5000 });

                    // Assert user is still on the login page
                    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                }
            });
        }



});