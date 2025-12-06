import {test} from '@playwright/test'

test.skip('Traversing b/w Tabs TC', async ({page}) => {

    // await page.goto('https://podtest.in')
    // let browserContext = page.context()

    // let p2 = await browserContext.newPage()
    // let p3 = await browserContext.newPage()

    // await page.bringToFront()
    // // await page.pause()

    // await p2.bringToFront()

    await page.goto('https://selectorshub.com/xpath-practice-page/')
    const newPagePromise = await page.context().waitForEvent('page')

    await page.getByText('Find out', { exact: true }).click()   //span[text()='Find out']
    const newPage = await newPagePromise

    let pages = page.context().pages()
    console.log('Pages1 Count is : ', pages.length)

    for(const p of pages){
        let title = await p.title()
        console.log('Current Page Title is : ', title)

        if(title.includes('xpath')){
            await p.bringToFront()
        }
    }

    await page.pause()
})

test.skip('Frame Locator TC', async ({page}) => {

    await page.goto('https://selectorshub.com/iframe-scenario/')

    // We can give seperately like below:
    const frame1 = page.frameLocator('#pact1')
    await frame1.locator("input[placeholder='First Crush']").fill('Abilash Ch')

    // We can give directly like below:
    // await page.frameLocator('iframe#pact1').locator('#inp_val').fill('Abilash')


    // If there is frame2 inside Frame1(When this Frame1 is in page), then below is the approach :
    const frame2 = frame1.frameLocator('#pact2')
    await frame2.locator("input[placeholder='Current Crush Name']").fill('Chintalacheruvula')

    await page.pause()
})