import {  Browser, BrowserContext, chromium, Page } from "@playwright/test" ;

async function  myFirstPlaywrightScript(): Promise<void>{

    let browser : Browser =await  chromium.launch(

        {headless: false});

    let context :BrowserContext = await   browser.newContext();

    let page : Page =await context.newPage();

     await  page.goto("https://www.edso.in/");    
     
     await page.close();
}

myFirstPlaywrightScript();
