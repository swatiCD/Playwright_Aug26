import { Browser, BrowserContext, chromium, Page } from "@playwright/test";

async function dropdowndemo() : Promise<void>{

    let browser : Browser = await chromium.launch({headless:false});

    let context : BrowserContext = await browser.newContext();

    let page : Page =await  context.newPage();

    await page.goto("https://www.letskodeit.com/practice");

    //Retrun all options from dropdown
    const options = await page.locator("#carselect").allTextContents();
    await console.log(options);
    page.waitForTimeout(5000);

    //select by option
    await page.locator("#carselect").selectOption("Honda");
    await page.waitForTimeout(5000);


    //select by index
    await page.locator("#carselect").selectOption({
        index: 1
    });
    await page.waitForTimeout(5000);



    //select by value
    await page.locator("#carselect").selectOption({
         label:'BMW'
    });
    await page.waitForTimeout(5000);

    //Get Selected Value
    const name =await page.locator("#carselect").inputValue();
    console.log("Default value in dropdown"+  name);
     await page.waitForTimeout(5000);


    //select multiple values
    await page.locator("#multiple-select-example").selectOption([
        'Orange',
        'Peach'
    ]);


    page.close();
    context.close();
    browser.close();

}

dropdowndemo();