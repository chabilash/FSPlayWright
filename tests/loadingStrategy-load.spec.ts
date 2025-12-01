import {test} from '@playwright/test'

//loadingStrategy-load
test.skip('loadingStrategy-load', async ({page}) => {

    //await page.goto('https://demo.evershop.io/account/login', {waitUntil: 'networkidle'})
    await page.goto('https://demo.evershop.io/account/login', {waitUntil: 'load'}) // Default is load
    // we have four values for waitUntil :
    // 1. domcontentloaded -> consider operation to be finished when the 'domcontentloaded' event is fired
    // 2. load -> consider operation to be finished when the 'load' event is fired
    // 3. networkidle -> consider operation to be finished when the 'networkidle' event is fired
    // 4. commit -> consider operation to be finished when the 'commit' event is fired


    await page.locator("[name='email']").fill('abilashchintalacheruvula@gmail.com')
    

    await page.pause()


})