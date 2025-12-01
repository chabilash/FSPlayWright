import {test} from '@playwright/test'

// Page Events:
// 1. load event

// domcontentloaded Event
test.skip('domcontentloaded Event on page', async ({page}) => {

    page.on('domcontentloaded',async (page) =>{
        let content = await page.content()
        console.log('Content Loaded is : ', content)
    })

    await page.goto('https://demo.evershop.io/account/login')
    
    await page.goto('https://youtube.com')

    await page.pause()

})

// load Event
test.skip('load Event & waitForEvent', async ({page}) => {

    /* page.on('load',async (page) =>{
        //let content = await page.content()
        //console.log('Content Loaded is : ', content)
        console.log('DOM Completely Loaded')
    }) */

    let page1 = page.waitForEvent('domcontentloaded')

    await page.goto('https://demo.evershop.io/account/login')
    let title = await (await page1).title()
    console.log('Title of the Page is : ', title) // the waitForEvent will be fired only for above page , not for below page
    
    await page.goto('https://youtube.com',{waitUntil: 'load'})

    //await page.pause()

})

test.only('waitForLoadState', async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login', {waitUntil: 'domcontentloaded'})
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    // After submit, below are the two events it will wait :

    await page.waitForLoadState('load') // It waits untill loading is completed
    console.log('Document has loaded completely')
    await page.waitForURL('https://demo.evershop.io/') // It waits until l the given url is reached
    console.log('It reached desired URL')


})





