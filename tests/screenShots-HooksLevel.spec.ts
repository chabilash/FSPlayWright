import {test} from '@playwright/test'

test.afterEach(async ({page} , testInfo) => {
    if(testInfo.status == 'passed'){
        let ssTC1 = await page.screenshot({
            fullPage : true,
        })
        testInfo.attach('ssTC1', {
            body : ssTC1,
            contentType : 'image/png'
        })
    }
})
test.skip('To capture Screenshots given at beforeEach-hook when PASSED/FAILED' , async ({page}, testInfo) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("input[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("input[name='password']").fill("Note@8008")

    await page.locator("//button[@type='submit']").click() 
    await page.waitForTimeout(2000)

    await page.locator("//div[@class='text-block-widget page-width']").isVisible()
    
})