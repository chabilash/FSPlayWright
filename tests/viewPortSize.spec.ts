import {test} from "@playwright/test"

//Viewportsize
test.skip("viewPortSize test" , async ({page}) => {

    await page.goto('https://podtest.in')

    console.log('Size of the Page is :',page.viewportSize())

    await page.setViewportSize({width:500 , height:400})

    console.log("Size of Page after Changes :", page.viewportSize())

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    await page.reload()
})