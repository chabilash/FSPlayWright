import {test} from '@playwright/test'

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

