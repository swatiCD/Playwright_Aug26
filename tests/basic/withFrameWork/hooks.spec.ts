import test from "@playwright/test";


test('verify textbox', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
    await page.locator('#userName').fill("Swati");
    await page.locator('#userEmail').fill('abctest@gmail.com');
    await page.locator('#currentAddress').fill("SB Road,Pune");
    await page.locator('#permanentAddress').fill("SB Road,Pune");
    await page.locator('#submit').click();
});

test('verify web table', async ({ page }) => {

    await page.goto('https://demoqa.com/webtables');
    // await page.locator('')

    

});

test('verify upload document', async ({ page }) => {

    await page.goto('https://testautomationcentral.com/demo/file_upload.html');

    await page.locator('#file-input').setInputFiles('D:/SWATI/PLAYWRIGHT_TYPESCRIPT/Marathi.pdf');
    await page.locator("//button[text()='Upload']").click();

});

test('verify download document ', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
     const [download] = await Promise.all([

        page.waitForEvent('download'),
        page.locator("//a[@type='button']").click()
    ]);

    await download.saveAs('D:/samplefile.pdf');
});