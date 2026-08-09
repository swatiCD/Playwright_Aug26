import { Browser, BrowserContext, chromium , Page} from "@playwright/test";

async function operation () : Promise<void> {

    let browser : Browser = await chromium.launch({headless: false});
    let context : BrowserContext =await  browser.newContext();
    let page : Page = await context.newPage();
    

    await page.goto("https://vits.shreevitthalabus.in/");

    //1. Click on "For You" from menu ---- nth element locator 
    // await page.locator("div:has-text('For You')").nth(0).click();
    // console.log("For You is clicked");

    //2. Click on searchbox
    await  page.waitForTimeout(3000);
    await page.getByPlaceholder('Search for Products, Brands and More').fill('watch');
    await  page.waitForTimeout(8000);
    console.log("search box clciked")
    
    page.close();
    browser.close();



}

operation();