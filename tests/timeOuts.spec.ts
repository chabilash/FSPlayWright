import {test} from '@playwright/test'

test.use({navigationTimeout:30000 , actionTimeout:25000}) // These Two timeouts are applied to all the test's in this file.

test.skip('timeOuts', async ({page , context}) => {

    //At Context level: If we apply these two below timouts at context level, it is applicable to all the sessions(pages) in that context.
    // context.setDefaultNavigationTimeout(25000)
    // context.setDefaultTimeout(5000)

    //At Page Level: This page level setting timeOuts is related to only this page & not applicable to other pages in this context
    //page.setDefaultTimeout(3000)
    //page.setDefaultNavigationTimeout(5000)



    test.setTimeout(20000) //Below are it's characteristics:
    // The above setTimeout is just apecific to this test only
    // default value for this test.setTimeout is 30sec.
    // This time out is only meant for whole test case execution(from start of TC to end of TC) as below hierarchy.
    // This timeout includes -> test function + fixtures setup + (beforeeach) + (afterEach). 
    // It doesn't inlude globalSetup , beforeAll , afterAll , globalTeardown
    // It doesn't includes waiting for finding elements etc etc.


    // Low Level Timeouts:
    //-------------------

    // page.setDefaultNavigationTimeout(8000) 
    // No default time. This is global setting timeout for all navigations in this test case.
    // Another way of global setting of this navigation timeout is be declaring in 'playwright.config.ts' file in 'use' section.

    



    await page.goto('https://demo.evershop.io/account/login', {timeout: 20000}) //This is another way to set navigation timeout indiviually

    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com",{timeout:25000})

    //Auto-waiting : PW auto-waits for all relevant checks to pass & only then performs the requested actions.
    // Detailed explanation given in 'playwright.dev/docs/actionability' site
    // There are 5 set of rules/checks this PW Auto-waiting & is explained in a detailed way in the above site.
    // This Auto-waiting has no default timeout set. It is binded with TC execution timeOut.




})


test.skip('Different waitfor() tc', async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    
    // await page.waitForURL('https://demo.evershop.io/',{timeout:10000,waitUntil:'load'}) // We can use this waitForURL() to load completely

    const shopKids = page.getByText('Shop kids', { exact: true })
    await shopKids.waitFor({state:'visible' , timeout:5000})
    // waitFor() has Four states: 1.attached, 2.visible, 3.detached, 4.hidden

    await page.goto('https://demo.evershop.io/checkout',{waitUntil:'load'})
    await page.locator("//input[@name='address[full_name]']").fill('Abilash Ch')

    await page.pause()

})