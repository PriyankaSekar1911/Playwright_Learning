import{test, expect} from '@playwright/test'

test('KeyBoard action validation',async({page})=>{

await page.goto('https://sdetqa.vercel.app/keyboard_actions_practice')

const currentKeyButton=page.locator('#keyDisplay')
await expect(currentKeyButton).toBeVisible()
await (currentKeyButton).focus()

await page.keyboard.insertText('Welcome')

await page.keyboard.down('Control')
await page.keyboard.press('C')
await page.keyboard.up('Control')

await page.keyboard.down('Control')
await page.keyboard.press('S')
await page.keyboard.up('Control')

await page.keyboard.down('Control')
await page.keyboard.press('X')
await page.keyboard.up('Control')

await page.keyboard.press('Control+X')
await page.keyboard.press('Control+c')
})