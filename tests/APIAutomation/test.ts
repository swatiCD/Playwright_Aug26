import {  page} from "@playwright/test";



page.on('dialolog' , async dialog=>{
    dialog.Type();
    dialog.message();
    dialog.Accept();
})


const [download] = await prompt.all([
 page.waitforEvent('downalod'),
 page.locator('').click();

])

await download.saveAs('D/sample.pdf');


page.locator('').setInputFile('D/1.pdf');
page.locator('upload').click()

const [child] = await Promise.all([
    
    context.waitforEvent('page');
    page.locator('').click();
]);

 child.waitforLoadsSatte();
child.locator('').click();
child.close();

page.bringTofront()

page.scerrnshot({
    path: 'D:/'
    fullscreen: true
})


let context : context = browser.newContext({
    recordVideo:{
        dir:'D/',
        size: {
            height:
            width: 
        }
    }
})