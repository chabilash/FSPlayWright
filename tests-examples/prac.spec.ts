import { test, expect } from '@playwright/test';


/*
test.skip('Practise test' , async({page}) => {
    await page.goto('https://www.linkedin.com/feed/')
    

})

test.skip('Practise test for new browser & context' , async({page}) => {

    await page.goto('https://www.linkedin.com/feed/')
    
    let context = page.context() // From this page , we are getting it's contect ( 1  step up )
    let page2 = context.newPage() // In that contect , we are creating newPage()
    await (await page2).goto('https://www.youtube.com/') // In the newPage, we are opening youtube

    let browser = context.browser() // From the above context, we are creating new browser ( 1 step up)
    let context2 = await browser?.newContext(); // From the browser, we are creating new context
    let page3 = await context2?.newPage() //In that context, creating new page
 
    await page3.goto('https://playwright.dev/docs/running-tests'); //  & opening url



    

});
*/
