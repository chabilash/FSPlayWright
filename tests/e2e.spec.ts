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

test.skip('Cookies', async ({context}) => {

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


//Let's create a listener for the Events
test.skip('Events-close', async ({context, browser}) => {
    context.on('close', () => { // This is the 'close' listener
        console.log('browserContext got Closed!!')
    })
    
    console.log('Execution started for context-1')
    let p1 = await context.newPage()
    await p1.goto('https://podtest.in')

    await context.close() //We are trying to close the context knowingly to check whether .on('close') event is triggered or not.

    console.log('Execution completed for context-1')
    console.log('Creating new context-2')
    const c1 = await browser.newContext()
    c1.on('close', () => { // creating this event listener for the above c1-context created by us manually
        console.log('browserContext c1 got Closed!!')
    })
    const p2 = await c1.newPage()
    await p2.goto('https://udemy.com')
    await c1.close()
    console.log('Executed new context-2')

})

//on Page Event
test.skip('on Page Event', async ({context , page}) => {

    context.on('page', async (p) => { // here, p is being passed with new page & we can access the new page here with help of 'p'
        const title = await p.title()
        console.log('Title of New Page is : ', title)
        console.log('New page created!!')
    })

    const p1 = (await context.newPage())
    const p2 = (await context.newPage())
    await page.goto('https://google.com') //for this page, event won't trigger, becoz this page already happened in the background before coming to this event line.
                                          //  so, it doesn't know that this event is present.
    


})

test.skip('event on console', async ({context}) => {

    context.on('console', async (msg) =>{ // When console event is triggered, we will be getting access to object - consoleMessage , where we can print all the cosole logs
                                 // This consoleMessage contains many methods like text(),type(),page(),args() & location() 
        console.log(msg.text())
        console.log(msg.type())
        console.log('Console Event triggered!!')
    })

    let p1 = await context.newPage()
    

})

test.skip('waitForEvent usecase', async ({context}) => {

    //WHEN NEWPAGE IS CREATED, EVENT IS FIRED & Listener waitForEvent() is notified
    const p1 = await context.newPage()

    /* context.on('page', () =>{ // This is 'page' event we discussed above
        console.log('New Page created!!')
    }) */

    // Event is registered & stored in 'p'. Now we can access that page & do what we want to do on that page    
    const pe1 = await context.waitForEvent('page') // We get access to the newPage
    await pe1.goto('https://youtube.com')
    
    
    



})



