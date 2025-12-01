import {expect, test} from '@playwright/test'

test.skip('test for locator', async ({page}) => {

    /* await page.goto('https://demo.evershop.io/account/login')

    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")

    await page.locator("[name='password']").fill("Note@8008")

    await page.locator("[type='submit']").click()

    //await page.pause() */

    // To use codegen , type -> 'npx playwright codegen' & we get the below code same as above by codegen

    await page.goto('https://demo.evershop.io/account/login');
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('abilashchintalacheruvula@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Note@8008');
    await page.getByRole('button', { name: 'SIGN IN' }).click();
    await page.pause()
})

// Locators are 2 types
// 1. Accessbility Approach -> It has many methods

// getByAltText
test.skip('getByAltText', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click()
    //await page.getByAltText("Nike react infinity run flyknit").click() 
    // the above getByAltText() is generally used when tagName is <img> & it has text like alt="..."
    // This can be used with regular expression as below:
    await page.getByAltText("Nike react infinity run flyknit", {exact:true}).click() 
    // above {exact: } means it exactly searches the string given by us even by trimming whitespaces in the ends
    // By default , it is {exact: false}
    await page.pause()

})

//getByLabel
test.skip('getByLabel', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    // Wherever we find <label> or 'aria-label' in DOM, we can use getByLabel directly by giving text mentioned in that label
    // This aria-label can be in any tag like input , button , img etc etc
})

//getByPlaceholder
test.only('getByPlaceholder', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    // This Placeholder generally works in the <input> tags
    await page.getByPlaceholder("Email", {exact:true}).fill("abilashchintalacheruvula@gmail.com")
    await page.getByPlaceholder("Password" , {exact:true}).fill("Note@8008")
    await page.locator("[type='submit']").click()
    await page.pause()

})

//getByRole
test.only('getByRole', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    
    // There's detailed explanation in the below link :
    //https://playwright.dev/docs/api/class-locator#locator-get-by-role

})

//getByText
test.skip('getByText', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    
    // To locate elements that contain given text
    // 1 --> <div>Hello <span>world</span></div>
    // 2 --> <div>Hello</div>

    // page.getByText('world') //It matches <span> in 1. line
    // page.getByText('Hello world') // It matches with 1. line
    // page.getByText('Hello' , {exact: true}) // It matches with 2. line, as it has exact : true
    // page.getByText(/Hello/) // It matches with both the div's in the above

})

//getByTitle
test.skip('getByTitle', async ({page}) => {
    await page.goto('https://demo.evershop.io/account/login')
    
    // allows loacting elements by their title attribute

    // <span title='issues count'>25 issues</span>
    await page.getByTitle('Issues Count') // This is how we extract getByTitle for the above
    
})




