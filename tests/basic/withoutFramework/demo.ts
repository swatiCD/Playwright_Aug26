import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";

async function demo () : Promise<void>{

    let browser : Browser = await chromium.launch({headless:false});

    let context : BrowserContext = await browser.newContext();

    let page : Page = await context.newPage();

    await page.goto("https://practice.expandtesting.com/login");

    //1.Click on Username textbox - ID
    const userNameTextbox : Locator = await page.locator('#username');
    await userNameTextbox.fill('practice');
     console.log("Textbox button is clicked")

    //2 Click on Password - ID
    const passwordTextBox : Locator = await page.locator('#password');
    await  passwordTextBox.fill('SuperSecretPassword!');
     console.log("Password button is clicked")

    //3. clcik on login 
    const loginButton :Locator = page.locator('#submit-login');
     await loginButton.click();
    console.log("Login button is clicked")

     //4. hastext
     const demolink : Locator = page.locator("a:has-text('Demos')");
     await demolink.click();
     console.log("Demo link is clicked")

     //4. nth() locator :click on Example
     const exampleLink :Locator = page.locator('.dropdown-item').nth(0);
     await  exampleLink.click();
     console.log("nth link is clicked- Example is clicked");

     

      //5. first() Locator :clcik on apps
    //   await demolink.click();
    //   const firstlocator: Locator = page.locator('.dropdown-item').first();
    //  await firstlocator.click();
    //  console.log("second element [App] from list is clicked");
    //  await  page.waitForTimeout(8000);

     //6. getByText()
    const EcommerceButton : Locator = page.getByText('E-commerce BookStore');
    await EcommerceButton.click();
    console.log("E-commerce BookStore button is clicked");



     //last locator(): click on Report
    //  await demolink.click();
    //  await  page.waitForTimeout(8000);
    //  const lastLocator : Locator = page.locator('dropdown-item').last();
    // await  page.waitForTimeout(8000);

    //  await lastLocator.click();

     



     


    browser.close();
    context.close();
    page.close();


}

demo();
