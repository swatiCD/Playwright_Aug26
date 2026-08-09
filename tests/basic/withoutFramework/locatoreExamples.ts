
import { Browser ,BrowserContext,chromium, Locator, Page } from "@playwright/test";

async function locatorExample(): Promise<void>{

    let browser : Browser = await chromium.launch({headless:false});

    let context : BrowserContext = await browser.newContext();
    let page : Page = await context.newPage();
      await page.goto('https://www.letskodeit.com/practice');
    //await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

    //ID Locator
    // const userNameTextBox : Locator = await page.locator('#login1');
    // await userNameTextBox.fill('swati'); 

    //2. Class locator
    // await page .goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // const userNameTextBox : Locator = await page.locator('.email-input');
    // await userNameTextBox.fill('swati');

    //3.css selector
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // const userNameTextbox : Locator = await page.locator("input[id='login1']");
    // userNameTextbox.fill('swati');
    // console.log("Login data entered")

  
     //await page.locator("a:has-text('PRACTICE')").click();

     //4. nth() locator
    //await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    //  await page.locator('.inputs').nth(2).fill("swati");

    //  //5. 1st Locator
    //  await page.locator('.inputs').first().fill('YASH');

    //  //6. LAST 
    //  await page.locator('.inputs').last().fill('susheel');

    //  await page.locator("button:has-text('Open Window')").click;
    //  console.log("Open window clicked");

    //  7.and() Locator : Combine multiple locators together - Click on Open tab which will open new tab
    //     await page.locator("a:has-text('Open Tab')"). and (page.locator('#opentab')).click();
    //   console.log("7. Open tab clicked");

     //8. 
    //    await  page.locator("a[type='button']").nth(0).click();
    //    console.log("PRACTICE is clicked");
    //     await  page.waitForTimeout(8000);
      
     //9 

        // await  page.locator("a:has-text('eCommerce Practice')").click();
        // await  page.waitForTimeout(8000);
        //  console.log("ecommerec clicked")

     //10 : ID selector
       //await page.locator('#enabled-example-input').fill("yash");
      
     //11. getBy text : to click on "All Courses" from menu
        await page.getByText('All Courses').click();
         console.log("done")

    

    
   page.close();
   context.close();
   browser.close();


}

locatorExample();