import {test} from '@playwright/test'


test.skip('TC1', async ({browser}) => { // browser is a fixture coming from workerArgs


    //Events --> To let know what to do when something happens
    // There are many events where a browser can handle such as -> on(close/dialog/page/request etc). API testing has many events to handle.
    browser.on('disconnected', (browser) => { // This will run when the browser gets closed/crashed for any reason
        console.log('Browser got disconnected!!')
    })

    // Looking into all the methods available under browser

    //browserType
    let browserType = browser.browserType()
    //console.log('browser type is : ', browserType)

    /* //newContext
    let c1 = await browser.newContext()
    let c2 = await browser.newContext() // We can create 'n' no of contexts(sessions) under each browser

    let contexts = browser.contexts() // This gives no of contexts created underthis browser as -> [c1,c2]

    //newPage
    let page1 = await c1.newPage()
    let page2 = await c2.newPage()// We can create 'n' no of pages under each context

    await page1.goto('https://google.com')
    await page2.goto('https://udemy.com')

    console.log('Length of Contexts: ',contexts.length) */

    //With the help of browser, we can directly create newPage , without creating context. Internally, PW creates context
    /* let page3 = await browser.newPage()
    await page3.goto('https://youtube.com')  */

    //To print version of the browser being used:
    //console.log('Browser Version : ', browser.version())

    // Is browser connected & active
    console.log('Is browser connected : ',browser.isConnected()) // It gives true if the browser is connected & active
    await browser.close() // Above event mentioned at the top will be triggered
    console.log('Is browser connected : ',browser.isConnected()) // It gives false now, since browser is closed in above step


    



    




})


test.skip('TC2', async ({context}) => { //context is a fixture being injected by PW for us to use directly

    // newPage()
    let p1 = await context.newPage()
    await p1.goto('https://google.com')
    //pages() -> it gives Array<> of pages opened

    let p2 = await context.newPage()
    await p2.goto('https://youtube.com')

    let pages = context.pages()
    console.log('No. of Pages : ', pages.length)
    //for-each doesn't work for promises. that's why below we are using for-of
    for(const p of pages) {
            let title = await p.title()
            console.log('Title is : ', title)
    }

})

test.only('Cookies', async ({context}) => {

    //Cookies:
    // addCookie([c1,c2,c3,....])
    //cookies() --> gives array of cookies
    //clearcookies()
    
    let cookie1 = { // We can create as many cookie's as we want in this manner
        name: 'Google',
        value: 'Google to help',
        url: 'https://google.com'
    }
    let cookie2 = { // We can create as many cookie's as we want in this manner
        name: 'Youtube',
        value: 'Youtube to help',
        url: 'https://youtube.com'
    }

    await context.addCookies([cookie1 , cookie2]) // This is how we add cookies in an array to context
    
    const cookies = await context.cookies()
    for(const c of cookies){
            console.log('Cookie is : ',c)
    }
    const cookieCount = cookies.length
    console.log('Count of Cookies added : ', cookieCount)

})