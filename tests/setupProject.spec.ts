import {test} from '@playwright/test'

test("setup Test", async ({page}) => {
    console.log("Running setup test")
    await page.goto('https://google.com')
})