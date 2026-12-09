import test from "@playwright/test";

//sample demo program
test('verify edso login pgae' , async({page})=>{
await page.locator('https://www.edso.in/');

await page.waitForTimeout(2000);
});

test('verify amazon page',  async({page})=>{
 
    await page.goto('https://www.amazon.in/');
 console.log("***********test***********");
});
