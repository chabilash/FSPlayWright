import {test} from '@playwright/test'

test("teardown Test", async ({page}) => {
    console.log("Running teardown test")
    await page.goto('https://google.com')
})