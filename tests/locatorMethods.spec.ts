import {test} from '@playwright/test'


// Locator Methods:


test.only('LocatorMethods', async ({page}) => {

    //page.setDefaultTimeout(3000)
    //page.setDefaultNavigationTimeout(5000)

    await page.goto('https://demo.evershop.io/account/login')
    
    const emailTB = page.locator("[name='email']")
    await emailTB.fill("abilashchintalacheruvula@gmail.com")
    // await emailTB.clear()

    // const boundBox = await emailTB.boundingBox() //This boundingBox() gives the location of the locator as {x-axis,y-axis,width,height}
    // console.log(`Bounding Box values of Email TextBox is : `, boundBox)

    // const commonLocator = page.locator('input')
    // let countInputTags = await commonLocator.count()//gives no. of Input tags in the DOM
    // console.log(`No. of <input> tags in the DOM are : `, countInputTags)
    // const commonLocators = await commonLocator.all() // Its an <arr> which collects all the elements with <input> tags in the DOM
    // console.log(`Locators with <input> tags in the DOM are : `, commonLocators)
    // for(const ele of await commonLocator.all()){ // Traversing through the list of <arr>
    //     await ele.fill('Hello All!!!')
    //     await page.pause()
    //     await ele.clear()
    //     await page.pause()
    // }

    // await commonLocator.nth(1).fill('Note@8008') //nth() is a method , to go directly to the specific element via indexes in the <arr> & take action
    // await commonLocator.first().clear() // first() is the method used from <arr> for the first element of <arr>. It acts like nth(0)
    // await commonLocator.first().fill("Hello Abilash!!!")
    // await commonLocator.last().fill('Abi!!!') // Last element in the <arr>

    
    // For check-boxes
    // await commonLocator.first().check() // If it's radio button, it checks. We have uncheck() also


    // For double-click
    // await commonLocator.dblclick() // To double-click any element


    //Different Methods of Locators
    // const p2 = page.locator("[type='submit']")
    // const classText = await p2.getAttribute("class")
    // console.log(`Class Text is : `,classText)
    // console.log(`Inner HTML is : `, await p2.innerHTML())
    // console.log(`Inner Text is : `,await p2.innerText())
    // console.log(`isEnabled : ` , await p2.isEnabled())
    // console.log(`isDisabled : ` , await p2.isDisabled())
    // console.log(`isEditable : ` , await p2.isEditable())
    // console.log(`isHidden : ` , await p2.isHidden())
    // console.log(`isVisible : ` , await p2.isVisible())
    


    // await pwdTB.fill("Note@8008")
    // await page.locator("[type='submit']").click() 

    await page.pause()


})