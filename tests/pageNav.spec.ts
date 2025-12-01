import {test, expect} from "@playwright/test"


//  Navigation methods()
// 1. goto('') - To Open URl
// 2. reload() - To reload any page
// 3. goBack() - To go back
// 4. goForward() - To go forward
// 5. close() - closes only the respective page, not other pages (if any present). 
//              If Only 1 page is there in a context and if we trigger close(), then it closes that single Page & it's respective context
// 6. isClosed() - To check whether it is closed or not & returns boolean value
// 7. title()
// 8. url()
// 9. bringToFront() -> 

test.skip('Page Navigation Methods', async ({page}) => {
    let browserContext = page.context()

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 

    await page.reload() // It reloads the same page again

    console.log('URL Opened is :', page.url())

    let title = await page.title()
    console.log("Title of the Page is : ", title)

    await page.goto('https://udemy.com')

    await page.goBack()

    await page.goForward()

    let isClosed = page.isClosed()
    console.log('Is myPage closed? --> ', isClosed)

    await page.close()

    isClosed = page.isClosed()
    console.log('Is myPage closed Now? --> ', isClosed)

    let newPage = await browserContext.newPage()
    await newPage.goto('https://youtube.com', {waitUntil : "load"})
    let newTitle = await newPage.title()
    console.log('New Page title is :', newTitle)
    





})

test.skip('bringTofront Method', async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    await page.reload() // It reloads the same page again

    let p2 = page.context().newPage()

    let p3 = page.context().newPage() // Now the Focus would be on P3

    await page.goto('https://youtube.com') // the first tab page will be loaded with youtube.com & still we can't see, as the focus is still on P3 tab.

    await page.bringToFront() // Now, we can see the page tab -> youtube.com

    await page.pause() // It stops here to debug more - opens debug options

})