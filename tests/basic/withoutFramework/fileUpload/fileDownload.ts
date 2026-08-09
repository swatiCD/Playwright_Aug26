import { Browser, BrowserContext, chromium, Page, expect } from "@playwright/test";

async function filedownload():  Promise<void> {

    const browser: Browser = await chromium.launch({ headless: false });

    const context: BrowserContext = await browser.newContext();

    const page: Page = await context.newPage();

    console.log("test");

    await page.goto('https://demo.automationtesting.in/FileDownload.html');

   const [download] = await Promise.all([

        page.waitForEvent('download'),
        page.locator("//a[@type='button']").click()
    ]);

    await download.saveAs('D:/samplefile.pdf');

    page.close();
    context.close();
    browser.close();



}

filedownload();