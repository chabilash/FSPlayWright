import {expect, test} from '@playwright/test'

test.skip('Assertions' , async ({page}) => {

    // Generic Assertions : No need to use of await

    // In JS , we have two types of equals. '==' works at value level equality & '===' works at the reference level equality(strict)

    // .toEqual() ==> works same like '=='
    // .toBe() ==> works same like '==='

    // let name1 = 'Abilash'
    // let name2 = 'Abilash1'
    // expect(name1).toEqual(name2)

    

    await page.goto('https://demo.evershop.io/account/login')
    // let expValue = 'Abilash'
    // let actValue = await page.locator(".login-form-inner h1").innerText()
    // expect(expValue).toEqual(actValue)

    await expect(page.locator(".login-form-inner h1")).toHaveText('Login') // It's a direct method - toHaveText()

})

test.skip('Generic Assertions', async () => {

    // let expVal = {id:35 , name:'Abi'}
    // let actVal = {id:35 , name:'Abi'}
    // expect(actVal).toEqual(expVal) // This gets Passed , becoz it compares only values of the Objects
    // expect(actVal).toBe(expVal) // This Fails , becoz it compares the reference (memory location) , which won't be same for two different objects


    // arrayContaining()
    // ------------------
    // let actArr1 = [1,3,'Abi',7,9,'Abilash']
    // let expArr1 = [7]
    // expect(actArr1).toEqual(expect.arrayContaining(expArr1))
    // expect(actArr1).toEqual(expect.arrayContaining([9]))

    // objectContaining()
    // -------------------
    // let actObj = {id:35 , name:'Abi'}
    // let expObj = {name:'Abi'}
    // expect(actObj).toEqual(expect.objectContaining(expObj))

    // stringContaining()
    // -------------------
    // let actStr = "Learning Playwright with TypeScript"
    // let expStr = 'TypeScript'
    // expect(actStr).toEqual(expect.stringContaining(expStr))


    // Doing Opposite way :

    let actArr1 = [1,3,'Abi',7,9,'Abilash']
    let expArr1 = [7]
    expect(actArr1).not.toEqual(expect.arrayContaining(['Ch'])) // Just adding'.not.' will checks Opposite

     // For all the methods above, we just can use '.not.' to do the Opposite of all.





})


test.skip('Locator Assertions', async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')

    await expect(page.locator("input[name='email']")).toBeEditable() // Use '.not.' for negation 

    // We have many methods on Locators - check the playwright.dev 

    // Hard Assert : If any assertion failes, the execution will abruptly stops & throws error without going further

    // Soft Assert : If any assertion fails in the middle, it goes for executing further steps till the end & finally TC Fails due to Assertion failure in the middle.

    await expect.soft(page).toHaveTitle('login123') // Assertion fails here, but still goes further & finally fails the TC.

    console.log('Abilash')
    await expect.soft(page).toHaveURL("https://demo.evershop.io/account/login")

})