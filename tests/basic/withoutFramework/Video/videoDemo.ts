
import { Browser, BrowserContext, chromium, Page } from "@playwright/test";

async function screenshotExample() {

    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext({
        recordVideo: {
            dir: `D:/SWATI/PLAYWRIGHT_TYPESCRIPT/Playwright_16July/tests/basic/Video`,
            size: {
                width: 1200,
                height: 1000
            }
        }
    });
    let page: Page = await context.newPage();

    await page.goto('https://www.letskodeit.com/practice');

    const [child] = await Promise.all([
        context.waitForEvent('page'),             //waits for a new browser page (window/tab) to open.
        page.locator('#openwindow').click() // clicks the button with ID openwindow, which triggers that new window.
    ]);

    //apply wait for new window

    await child.waitForLoadState();  //Waits until the new page (child) has fully loaded before interacting with it.

    await child.getByText('INTERVIEW').click();


    await console.log(await child.title());

    child.close();

    await page.bringToFront();

    page.waitForLoadState();





    page.close();
    context.close();
    browser.close();

}

screenshotExample();