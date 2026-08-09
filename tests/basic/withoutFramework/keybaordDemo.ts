import { Browser, BrowserContext, chromium, Page } from "@playwright/test";

async function keyboardDemo(): Promise<void> {

    let browser: Browser = await chromium.launch({ headless: false });

    let context: BrowserContext = await browser.newContext();

    let page: Page = await context.newPage();

    await page.goto("https://www.letskodeit.com/practice");

    await page.screenshot({ path: 'D:/SWATI/PLAYWRIGHT_TYPESCRIPT/Bhagu.png',
      fullPage: true
    });

  //  const textbox1 = await page.locator('//input[@placeholder="Enter Your Name"]');
    await page.locator("#carselect").click();
   await page.waitForTimeout(3000);
   await page.locator("#carselect").focus();
      await page.waitForTimeout(3000);
   // await textbox1.focus();
    // await page.waitForTimeout(5000);
    // await textbox1.fill("swati is Manager");
    // await page.waitForTimeout(3000);
    // await page.keyboard.press('Control+A');
    // await page.waitForTimeout(3000);
    // await page.keyboard.press('Delete');

    // await textbox1.click();
    // await page.waitForTimeout(3000);
    // await page.keyboard.type('playwright ');
    // await page.waitForTimeout(3000);





    // await page.waitForTimeout(3000);
    // await page.keyboard.press('Control+A');
    // await page.waitForTimeout(3000);
    // await page.keyboard.press('Control+C');
    // await page.waitForTimeout(3000);
    // await page.locator("#displayed-text").click();
    // await page.waitForTimeout(3000);
    // await page.keyboard.press('Control+v');


    page.close();
    context.close();
    browser.close();






}

keyboardDemo()