import { test } from "@playwright/test";


test.skip('Drop down tc' , async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    
    // await page.waitForURL('https://demo.evershop.io/',{timeout:10000,waitUntil:'load'}) // We can use this waitForURL() to load completely

    const shopKids = page.getByText('Shop kids', { exact: true })
    await shopKids.waitFor({state:'visible' , timeout:5000})
    // waitFor() has Four states: 1.attached, 2.visible, 3.detached, 4.hidden

    await page.goto('https://demo.evershop.io/checkout',{waitUntil:'load'})
    await page.locator("//input[@name='address[full_name]']").fill('Abilash Ch')

    await page.locator('[name="address[telephone]"]').fill('9348012345')
    await page.locator('[name="address[address_1]"]').fill('5925, NAPOLEAN HIGHWAY DR,')
    await page.locator('[name="address[city]"]').fill('TAMPA')

    const country = page.getByLabel('Country')
    await country.selectOption('US')

    await page.getByLabel('Province').waitFor({state : 'visible'})
    const province = page.getByLabel('Province') 
    await province.selectOption('Florida')
    

    await page.getByRole('textbox', { name: 'Postcode' }).fill('34567')

    const contToPayment = page.getByText('Continue to payment', { exact: true })
    await contToPayment.scrollIntoViewIfNeeded()

    const expDeliv = page.getByText('Express Delivery - $15.00', { exact: true })
    // await expDeliv.scrollIntoViewIfNeeded()
    await expDeliv.waitFor({state : "attached", timeout : 10000})
    const expDelivStatus = await expDeliv.isChecked() // Gives false, since it is Unchecked
    console.log(`Is Express Delivery Checked ? : `, expDelivStatus)
    await expDeliv.click()

    await page.pause()

})


test.skip('WebTables TC', async ({page}) => {

    await page.goto('https://demo.evershop.io/account/login')
    await page.locator("[name='email']").fill("abilashchintalacheruvula@gmail.com")
    await page.locator("[name='password']").fill("Note@8008")
    await page.locator("[type='submit']").click() 
    
    // await page.waitForURL('https://demo.evershop.io/',{timeout:10000,waitUntil:'load'}) // We can use this waitForURL() to load completely

    const shopKids = page.getByText('Shop kids', { exact: true })
    await shopKids.waitFor({state:'visible' , timeout:5000})
    // waitFor() has Four states: 1.attached, 2.visible, 3.detached, 4.hidden

    await page.goto('https://demo.evershop.io/cart',{waitUntil:'load'})

    // There's a webtable in the cart Page.
    // Generally Webtables are represented by 'table' in DOM.
    // under 'table' there will be Two tags -> <thead> (nothing but header type, which contains column names) & <tbody> (which contains actual data)
    // No. of Columns in <thead> & <tbody> are same. but, <thead> contains only 1 row(as it contains column names only).
    // <tbody> contains multiple rows depending upon the data its respective table contains.


    //To get the column count in <thead> ( Anyway, <tbody> column count is also same)
    // const colCount = await page.locator("//table/thead/tr/td").count()
    const colCount = await page.locator("table thead tr td").count() // This is CSS selector
    console.log("Column count in the WebTable : ",colCount)

    let columns = await page.locator("table thead tr td").all() // It gives array of Locators. From this we need to extract the names of the locators
    let colNames: string[] = []
    for(const ele of columns){
        let nameCol = await ele.locator("span").innerText()
        colNames.push(nameCol)
    }
    colNames.forEach((element) => {
        console.log("Column Name is : ",element)
    });


    // Now, let's get the data from the table: <tbody>
    // ----------------------------------------------

    // row count
    const rowCount = await page.locator("table tbody tr").count()
    console.log("Row Count is : ", rowCount)

    let rows = await page.locator("table tbody tr").all()

    let rowsContent : string[][] = []
    for(const row of rows){

        let rowCont : string[] = []

        rowCont.push(await row.locator("//td[1]//div[@class='cart-tem-info']/a").innerText())
        rowCont.push(await row.locator("//td[2]//div/span[@class='sale-price']").innerText())
        rowCont.push(await row.locator("//td[3]//input").getAttribute('value')??'No Data')
        rowCont.push(await row.locator("//td[4]//span").innerText())

        rowsContent.push(rowCont)

    }

    rowsContent.forEach((row) => {
        console.log("Row Data : ",row)
    })





    await page.pause()


})