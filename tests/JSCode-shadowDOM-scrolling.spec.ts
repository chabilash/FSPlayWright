import {test} from '@playwright/test'

test.skip('JS Code Execution' , async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')

    // This si One way of filling
    // await page.locator("input[name='email']").fill('Abilash')

    // This is Second way of filling
    // await page.locator("input[name='email']").click()
    // await page.keyboard.type('Abilash')

    // The 3rd way is using JS : Instead of using Playwringt, we use direct way of dealing elements in the DOM using JS
    // Playwright provides few methods to execute JS code directly on a page.
    // 1. evaluate()
    // await page.evaluate(() => { // using arrow function as parameter
    //     document.querySelector("input[name='email']").value=('Abilash') // This line will be throwing error, as we are using TypeScript, not JS(Ignore the red line & run).
    // })

    // We can use this evaluate() to print console log
    // await page.evaluate(() => {
    //     console.log("Executing Evaluate()!!!")
    // })

    // ---------------------------------------------------------------------------------------------------------------------------------------
    // At Page Level:
    // -------------


    // If we don't want to hard-c0de the value for evaluate func & want to pass a argument :
    // await page.evaluate(
    //     (arg1) => { 
    //         document.querySelector("input[name='email']").value=arg1 },  // Here, the second Paramenter str 'Abilash' goes & gets assigns to arg1 of arrow function
    //     'Abilash' 
    // )

    //  await page.evaluate(
    //     (arg1) => { 
    //         document.querySelector("input[name='password']").value=arg1 },  
    //     'Password' 
    // )

    // If we want to pass multiple values to evaluate(): We pass an array[]
    // await page.evaluate(
    //     ([arg1,arg2]) => { 
    //         document.querySelector("input[name='email']").value=arg1 
    //         document.querySelector("input[name='password']").value=arg2 },  
    //     ['Abilash','Password' ]
    // )

    // We can pass as an objects also:
    // await page.evaluate(
    //     ([arg]) => { 
    //         document.querySelector("input[name='email']").value=arg.fName 
    //         document.querySelector("input[name='password']").value=arg.password },  
    //     [fName : 'Abilash',password : 'Password' ]
    // )

    // At Locator level:
    // ------------------

    // at locator level also, we have evaluate()
    let email = page.locator("input[name='email']")
    let pwd   = page.locator("input[name='password']")
    email.evaluate(
        (ele,arg1) => { // This arrow func acepts 2 parameters. Firstone ele receives 'email' locator & arg1 receives the string passed as second argument
            ele.value=arg1
            
    }, 'Abilash')

    pwd.evaluate(
        (ele,arg1) => { 
            ele.value=arg1
            
    }, 'Password')



    await page.pause()

})


test.skip('Shadow DOM - Handling', async ({page}) => {

    await page.goto('https://selectorshub.com/xpath-practice-page/')

    // PW gives a convenience to directly access the shadow-dom elements.

    // Approach 1 : Directly accessing elements
    // await page.goto('https://selectorshub.com/xpath-practice-page/')
    // await page.locator("#kils").fill('Abilash') // Directly we can access these shadow-dom elements(unlike Selenium)
    // // await page.locator("#kils").scrollIntoViewIfNeeded({timeout : 3000})
    // await page.locator("#pizza").fill('Chicken Pizza')

    // Approach 2 : via Piercing: >>> piercing
    // ---------------------------------------
    await page.locator("div#userName >>> #kils").fill('Abilash')
    await page.locator("div#app2 >>> #pizza").fill('Chicken Pizza')

    await page.pause()
})


test.skip('Scrolling down the page', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    // await page.locator("input[name='email']").fill("abilashchintalacheruvula@gmail.com")
    // await page.locator("input[name='password']").fill("Note@8008")
    // await page.locator("[type='submit']").click() 

    // There are 4 ways to Scroll

    // 1. scrillIntoViewIfNeeded()
    // ----------------------------
    // await page.getByRole('heading', { name: 'Footer Links' }).scrollIntoViewIfNeeded()

    // 2. using keybord.press('ArrowDown'/'PageDown')
    // ---------------------------------------------
    // await page.keyboard.press('ArrowDown')
    // await page.keyboard.press('ArrowDown')
    
    // await page.keyboard.press('PageDown')
    // await page.keyboard.press('PageDown')
    // await page.keyboard.press('PageDown')

    // 3. using mouse.wheel(0,500) --> Here, 0 -> horizontal & 500 -> vertical
    // await page.mouse.wheel(0,1500)

    // 4. using evaluate()
    // --------------------
    // await page.evaluate(() => {
    //     // document.querySelector("select#colors")?.scrollTo(0,200)

    //     // To know how much we want to scroll
    //     let height = document.querySelector("select#colors")?.clientHeight // This gives the height the scroll which can be done
    //     document.querySelector("select#colors")?.scrollTo(0,height)
    // })




    await page.pause()

})

