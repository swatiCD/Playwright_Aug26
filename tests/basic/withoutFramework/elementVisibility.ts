import { Browser, BrowserContext, chromium, Locator, LocatorScreenshotOptions, Page } from "@playwright/test";

async function nav() :Promise <void>{

    let browser :Browser = await chromium.launch({headless:false});

    let context : BrowserContext =await browser.newContext();

     let page : Page = await context.newPage();

     page.goto("https://www.letskodeit.com/practice");

    //  const disablebtn : Locator = await page.locator('#disabled-button');
    //  const enablebtn : Locator = await page.locator('#enabled-button');
    //  const textbox : Locator =await  page.locator('#enabled-example-input');

    //  await  page.waitForTimeout(5000);
    //  console.log(await textbox.isEnabled());
    //  await textbox.fill("Swati");
    //  await  page.waitForTimeout(4000);

    //  await disablebtn.click();
    //  await  page.waitForTimeout(5000); 
    //  console.log(await textbox.isEnabled());
    //  console.log(await textbox.isDisabled());
    //  await enablebtn.click();

    //  await  page.waitForTimeout(5000);
    //  console.log(await textbox.isEnabled());
  

    const hidebtn = await page.locator("#hide-textbox");
    const showbtn = await page.locator("#show-textbox");
    const text_display= await page.locator("#displayed-text");

    await showbtn.click();
    console.log(await text_display.isHidden());
    //console.log(await text_display.isVisible());

    await hidebtn.click();
    console.log(await text_display.isHidden());
    await  page.waitForTimeout(5000);



    page.close();
    context.close();
    browser.close();
}

nav();