import { Browser, BrowserContext, chromium , Page} from "@playwright/test";

async function test() : Promise<void> {

    let browser : Browser = await chromium.launch({headless : false});

    let context : BrowserContext =await browser.newContext();

    let page : Page = await context.newPage();
    page.goto("https://petstore.octoperf.com/actions/Catalog.action");
    
    await page.locator('//*[@id="QuickLinks"]/a[1]').click();
    await  page.waitForTimeout(3000);

    await page.locator("a:has-text('FI-SW-01')").nth(0).click();
    //await page.locator('//*[@id="Catalog"]/table/tbody/tr[2]/td[1]/a').click()  ;  > working xpath
    await page.locator("a:has-text('EST-1')").click();
    await  page.waitForTimeout(3000);
    const price = await page.locator('//*[@id="Catalog"]/table/tbody/tr[6]/td').textContent();
    console.log("Price of selected item is " + price);
    //await page.locator("//*[@id='Catalog']/table/tbody/tr[2]/td[1]/a").click();  > working xpath
    await page.locator("a:has-text('Add to Cart')").nth(0).click();
    await  page.waitForTimeout(3000);
    //await page.locator()



   




    console.log("clicked")















   
    //  page.goto("https://vits.shreevitthalabus.in/");
    //1. Login button : user name 
    //await  page.waitForTimeout(3000);
    //css selector
    // await page.locator("//input[@id='login']").nth(0).fill('Vitthala');
    // await  page.waitForTimeout(3000);
    //css selector
    // await page.locator("//input[@id='password-field']").nth(0).fill('Susheel@22');
    // await  page.waitForTimeout(3000);
    //id locator
    // await page.locator('#login_button').click();
    // await  page.waitForTimeout(9000);


    page.close();
    browser.close();



}

test();