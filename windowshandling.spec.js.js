const{test, chromium} = require('@playwright/test'); // added chromium only in windowshandling, type of window like firefox,webkit

test('create page', async()=>{
    //create browser
    const browser = await chromium.launch();
    //create context --->creating each browser window
    const context = await browser.newContext();
    //create page ----> create multiple tab using single context
    const page = await context.newPage();
    await page.goto("https://www.amazon.in/ref=nav_logo");

   // const page2 = await context.newPage();
   // await page2.goto("https://www.flipkart.com/");

    const context2 = await browser.newContext();
    const page3 = await context2.newPage();
    await page3.goto("https://www.facebook.com/");

    const context3 = await browser.newContext();
    const page4 = await context3.newPage();
    await page4.goto("https://www.flipkart.com/");

    //switch to focus page, mention page no
    await page3.bringToFront();
    await page3.locator("//input[@name='email']").fill("gomathi");
    await page.waitfortimeout(3000);

    


});
