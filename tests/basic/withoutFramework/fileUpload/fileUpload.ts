import { Browser, BrowserContext, chromium, Page, expect } from "@playwright/test";

async function fileupload():  Promise<void> {

    const browser: Browser = await chromium.launch({ headless: false });

    const context: BrowserContext = await browser.newContext({
        recordVideo:
        {
            dir: 'D/',
            size: {
                height: 1200,
                width: 1200
            }
        }

    });

    const page: Page = await context.newPage();

   

    console.log("test");

    await page.goto('https://testautomationcentral.com/demo/file_upload.html');

    await page.locator('#file-input').setInputFiles('D:/test.png');

    await page.waitForTimeout(5000);

    await page.locator("//button[text()='Upload']").click();

    //  const successMessage = page.locator("text=File 'test.png' uploaded successfully.");

    // // const msg : string ='File "test.png" uploaded successfully.';

    //  await expect(successMessage).toBeVisible()

    //  await expect(successMessage).toHaveText("File 'test.png' uploaded successfully.");

    page.close();
    context.close();
    browser.close();



}

fileupload();