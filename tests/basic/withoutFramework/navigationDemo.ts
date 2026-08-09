import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";


async function navigationTest() :Promise <void>{

    let browser :Browser = await chromium.launch({headless:false});

    let context : BrowserContext =await browser.newContext();

     let page : Page = await context.newPage();

     page.goto("https://www.amazon.in/");

     //print the list of elements under selected locator
  
     await page.locator("//span[text()='Hello, sign in']").click(); 
    await  page.waitForTimeout(5000);
    page.goBack();
    await page.waitForTimeout(4000);
    page.goForward();
    await page.waitForTimeout(4000);

    //


    page.close();
    context.close();
    browser.close();



}

navigationTest();