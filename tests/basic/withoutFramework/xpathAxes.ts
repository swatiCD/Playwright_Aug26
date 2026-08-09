import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";


async function xpathAxes() :Promise <void>{

    let browser :Browser = await chromium.launch({headless:false});

    let context : BrowserContext =await browser.newContext();

     let page : Page = await context.newPage();

     page.goto("https://www.amazon.in/");
     await page.locator("//span[text()='Hello, sign in']").click(); 
    await  page.waitForTimeout(5000);
    page.goBack();
    await page.waitForTimeout(4000);
    page.goForward();
    await page.waitForTimeout(4000);
    page.reload();

     //print the list of elements under selected locator
     
    // const Slist :Locator = await page.locator("//li[@class='nav-li']//following::li"); 
    // await  page.waitForTimeout(8000);
    // console.log  (await Slist.count());


    //


    page.close();
    context.close();
    browser.close();



}

xpathAxes();