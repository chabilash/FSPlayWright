import {test} from '@playwright/test'

test.skip('iFrames practise' , async ({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')

    // Approach1 - Using frmaeLocator()
    // --------------------------------
    // const fr1 = page.frameLocator("//iframe[@id='courses-iframe']")
    // await fr1.locator("//a[text()='Browse Learning Paths']").click()

    // Approach2 - using frame()
    // -------------------------
    // To use frame() -> We should only use either url / name of the frame given in the DOM.
    // let fr1 = page.frame({name:'iframe-name'}) // Here, in the above page for iframe, name & src(nothing but url) are given.
    let fr1 = page.frame({url:'https://rahulshettyacademy.com/'})

    // if(fr1){ // If fr1 contains data, if{..} executes & it fr1 is null, it won't
    //     await fr1.locator("//a[text()='Browse Learning Paths']").click()
    // }

    await fr1?.locator("//a[text()='Browse Learning Paths']").click() //Instead giving if{..}, we can directly write by giving '?'. It works same like if-block

    // If we want to convert locator() to frameLocator() , then use contentFrame() like below:
    // locator() -to- FrameLocator() ==> use contentFrame()
    page.locator("xxxxxxxxx").contentFrame() // --> This returns FrameLocator.

    // If we want to convert the frameLocator() to normal locator() , then use owner() like below:
    // frameLocator() -to- locator() ==> use owner()
    page.frameLocator("xxxxxxxxx").owner() // This return Locator.



    await page.pause()
})


test.skip('Mouse & Keyboard Events', async ({page}) => {

// Mouse Events:
// 1.wheel() , 2.click(left & right click), 3.dbclick(), 4.move(), 5.up(), 6.down()

//Keyboard Events:
// 1.up(), 2.down(), 3.press(), 4.inserText(), 5.type()

// await page.goto('https://rahulshettyacademy.com/AutomationPractice/')

await page.goto('https://demo.evershop.io/account/login')

// await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
await page.locator("[name='email']").click({button:'left'})
await page.keyboard.insertText('Abilash')

// await page.locator("[name='password']").fill("Note@8008")
// await page.locator("[name='password']").click({button : 'left'})
// await page.keyboard.insertText('Note@8008')

// await page.locator("[type='submit']").click() 
// await page.locator("[type='submit']").click({button : 'left'})

await page.locator(".login-form-inner h1").dblclick() //Its a CSS selector & Just to hightlight the 'Login' text to use it for next step
await page.keyboard.press("Meta+c") // It copies the text 'Login'(Since it is MacOs, instead of Control, use Meta)
await page.locator("[name='email']").click() // It clicks on the email textbox to paste above 'Login' concatenating with 'Abilash'
await page.keyboard.press("Meta+v") // It pastes 'Login' Text (Since it is MacOs, instead of Control, use Meta)

await page.pause()

})


test.skip('drag and Drop', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    // Using Mouse actions to do drag & drop
    // const srcPos = page.locator('#draggable')
    // const targetPos = page.locator('#droppable')
    // await srcPos.hover()
    // await page.mouse.down({button : 'left'})
    // await targetPos.hover()
    // await page.mouse.up()

    // Using direct dragAndDrop()
    // --------------------------
    await page.dragAndDrop('#draggable','#droppable') // Just by giving source xpath & target xpath


    await page.pause()

})

