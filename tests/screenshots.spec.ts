import {test} from '@playwright/test'


test.only('TC1 - Screenshots of fullPage & Locators' , async ({page}, testInfo) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("input[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("input[name='password']").fill("Note@8008")
    // await page.locator("//button[@type='submit']").click() 

    // await page.screenshot({ // All the below parameters are Optional**************
    //     fullPage : true, // bydefault, it's false. If we want full page screenshot(by full scrolldown) , enable it to true
    // })

    let loginPageTC1 = await page.screenshot({
        fullPage : true,
    })
    testInfo.attach('loginPageTC1', {
        
        body : loginPageTC1,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let signInEleTC1 = await page.locator("//button[@type='submit']").screenshot()
    testInfo.attach('signInEleTC1', {
        
        body : signInEleTC1,
        contentType : 'image/png'
    }) 

    await page.locator("//button[@type='submit']").click() 
    await page.waitForTimeout(5000)
    let homePageTC1 = await page.screenshot({
        
        fullPage : true,
    })
    testInfo.attach('homePageTC1', {
        
        body : homePageTC1,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let textBoxWidgetTC1 = await page.locator("//div[@class='text-block-widget page-width']").screenshot()
    testInfo.attach('textBoxWidgetTC1', {
        
        body : textBoxWidgetTC1,
        contentType : 'image/png'
    }) 


    // await page.pause()
})


test.skip('TC2 - Screenshots of fullPage & Locators' , async ({page}, testInfo) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("input[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("input[name='password']").fill("Note@8008")
    // await page.locator("//button[@type='submit']").click() 

    // await page.screenshot({ // All the below parameters are Optional**************
    //     fullPage : true, // bydefault, it's false. If we want full page screenshot(by full scrolldown) , enable it to true
    // })

    let loginPageTC2 = await page.screenshot({
        fullPage : true,
    })
    testInfo.attach('loginPageTC2', {
        
        body : loginPageTC2,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let signInEleTC2 = await page.locator("//button[@type='submit']").screenshot()
    testInfo.attach('signInEleTC2', {
        
        body : signInEleTC2,
        contentType : 'image/png'
    }) 

    await page.locator("//button[@type='submit']").click() 
    await page.waitForTimeout(3000)
    let homePageTC2 = await page.screenshot({
        fullPage : true,
    })
    testInfo.attach('homePageTC2', {
        
        body : homePageTC2,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let textBoxWidgetTC2 = await page.locator("//div[@class='text-block-widget page-width']").screenshot()
    testInfo.attach('textBoxWidgetTC2', {
        
        body : textBoxWidgetTC2,
        contentType : 'image/png'
    }) 


    // await page.pause()
})


test.skip('Video capturing of execution', async ({page}, testInfo) => {

    // In order to capture Video of execution, we need to turn video : 'on' in the palywright.config.ts file - use section 


    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("input[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("input[name='password']").fill("Note@8008")
    // await page.locator("//button[@type='submit']").click() 

    // await page.screenshot({ // All the below parameters are Optional**************
    //     fullPage : true, // bydefault, it's false. If we want full page screenshot(by full scrolldown) , enable it to true
    // })

    let loginPageVideo = await page.screenshot({
        fullPage : true,
    })
    testInfo.attach('loginPageVideo', {
        
        body : loginPageVideo,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let signInEleVideo = await page.locator("//button[@type='submit']").screenshot()
    testInfo.attach('signInEleVideo', {
        
        body : signInEleVideo,
        contentType : 'image/png'
    }) 

    await page.locator("//button[@type='submit']").click() 
    await page.waitForTimeout(3000)
    let homePageVideo = await page.screenshot({
        
        fullPage : true,
    })
    testInfo.attach('homePageVideo', {
        
        body : homePageVideo,
        contentType : 'image/png'
    }) // Here, the above captured screenshot will be attached with testInfo

    let textBoxWidgetVideo = await page.locator("//div[@class='text-block-widget page-width']").screenshot()
    testInfo.attach('textBoxWidgetVideo', {
        
        body : textBoxWidgetVideo,
        contentType : 'image/png'
    }) 


    // await page.pause()
})

// All the above recorded videos are stored in the playwright-report & test-results folder at root fir.

