import { Browser, BrowserContext, chromium, Page } from "@playwright/test";

async function mouseActions() : Promise<void>{

    let browser : Browser = await chromium.launch({headless:false});

    let context : BrowserContext = await browser.newContext();

    let page : Page =await  context.newPage();
    await page.waitForTimeout(5000);

   // await page.goto("https://qa-practice.netlify.app/double-click");

    // double click
    // await page.locator('#double-click-btn').dblclick();
    //await page.waitForTimeout(5000);

    //right click 

    // await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    // await page.waitForTimeout(5000);
    // await page.locator('//span[text()="right click me"]').click({ button: "right"});

    //hover mouse
    // await page.goto('https://www.flipkart.com/');
    // await page.locator('//span[@role="button"]').click();
    // await page.waitForTimeout(3000);
    // await page.locator('//a[@title="Login"]').hover();
    // await page.waitForTimeout(3000);

    ////mouse drag and drop
    // page.goto("https://selenium08.blogspot.com/2020/01/drag-drop.html");
    // await page.waitForTimeout(3000);
    // const point =page.locator("//div[@id='draggable']").dragTo(page.locator('#droppable'));
    // await page.waitForTimeout(3000);

    
   
   








    


    page.close();
    context.close();
    browser.close();

}

mouseActions();