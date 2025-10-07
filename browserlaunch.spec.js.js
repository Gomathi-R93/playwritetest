//spec.js means test specification file
//helps playwrights auto detect test file while running

// import playwright test
const{test} = require('@playwright/test')

test('youtube', async ({ page }) => {

   await page.goto("https://www.Youtube.com")
   await page.waitForTimeout(3000); // static wait // await timeout doesnt support in firefox
   await page.goBack();
   await page.goForward();
   await page.reload(); // reload takes time in firefox
   var pageTitle= await page.title();
   console.log(pageTitle);
   var pageUrl= await page.url();
   console.log(pageUrl);

   });

 test('locators',async({page})=>{

   await page.goto("https://www.facebook.com")
   await page.locator('[class="inputtext _55r1 _6luy"]').fill("gomathi"); // using id
   await page.locator("#pass").fill("12876@gj"); // using id
   await page.locator("//button[@type='submit']").click();// using xpath ---> //tagname[text()='te]
});
// browser will lauch for each and everytest even url not given, instead u can give command to print in console log
// test name should not be same as in filename if its same then complete file test will run
// use:  -g "testname" for the specific test to run
// --browser=firefox --headed

 test('amazon',async({page})=>{

   await page.goto("https://www.amazon.in");
   await page.locator("//input[@role='searchbox']").fill("mobile");
   await page.locator("//input[@type='submit']").click();

});

 test('samsung',async({page})=>{

   await page.goto("https://www.amazon.in");
   await page.locator("(//a[@class='nav-a  '])[5]").click();
   await page.locator("(//span[text()='Samsung'])[2]").click();
   await page.locator("//img[@data-image-index='1']").click();
   await page.waitForTimeout(3000);


});

//text --->//tagname[text()='fulltext']
//xpath 1 of 1 --->//tagname[@attributename='attributevalue']
//xpath 1 of many ---->(//tagname[@attributename='attributevalue'])[lengthcount]

//textbox,button and name are constant in syntax,only attribute value and text should enter
//await page.getByRole("link",{name:"Mobiles"}).click(); // use link word if its on tagname 'a'
//await page.getByRole('textbox', { name: 'attributevalue' }).fill('iPhone');
//await page.getByRole('button', { name: 'text' }).click();

//await page.screenshot({path: "Home.png"}); //screenshot of visible page
//await page.screenshot({ path: "Home2.png", fullPage: true }); //entire page screenshot
//const date = new Date().toISOString().replace(/[:.]/g, '-'); //screenshot with date
//await page.screenshot({ path: `screenshot_${date}.png` });

test('ajio',async({page})=>{

   await page.goto("https://www.ajio.com");
   await page.locator("//span[text()='MEN']").click();
   await page.locator("//input[@type='text']").fill("shoes");
   await page.locator("//span[@class='ic-search']").click();
   await page.waitForTimeout(3000);

   });

   test('mobile',async({page})=>{

   await page.goto("https://www.amazon.in");
   await page.getByRole("link",{name:"Mobiles"}).click(); // use link word if its on tagname 'a'
   await page.getByRole('textbox', { name: 'Search Amazon.in' }).fill('iPhone');
   await page.getByRole('button', { name: 'Search Amazon.in' }).click();
   await page.screenshot({path: "Home.png"}); //screenshot of visible page
   await page.screenshot({ path: "Home2.png", fullPage: true }); //entire page screenshot

   });

   test('HRM',async({page})=>{

   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   await page.locator("//input[@name='username']").fill("Admin");
   await page.locator("//input[@type='password']").fill("admin123");
   await page.locator("//button[text()=' Login ']").click();
   await page.waitForTimeout(3000);

   });

    test('Orange',async({page})=>{

   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   await page.locator("//input[@name='username']").fill("Admin");
   await page.locator("//input[@type='password']").fill("admin123");
   await page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--main orangehrm-login-button']").click();
   await page.waitForTimeout(3000);

   });

   test('facebook',async({page})=>{

  
   await page.goto("https://www.facebook.com")
   await page.screenshot({path: "Home.png"});
   var date = new Date().toISOString().replace(/[:.]/g, '-');
   await page.screenshot({ path: `screenshot_${date}.png` });
   await page.getByRole("textbox", { name: "email" }).fill("gomathi"); 
   await page.getByRole("textbox", { name: "pass" }).fill("avtyf@123");
   await page.screenshot({path: "Home2.png", fullpage: true });
   await page.getByRole("button", { name: "Log in" }).click();
   
 });

 test('demo',async({page})=>{

   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   await page.getByRole("textbox", { name: "username" }).fill("Admin");
   await page.getByRole("textbox", { name: "password" }).fill("admin123");
   await page.getByRole("button", { name: " Login" }).click();
   await page.waitForTimeout(3000);

   });

test('SingleDropdown',async({page}) => {
await page.goto("https://www.amazon.in");
await page.locator('select').selectOption({label:"Baby"}); // (select -tagname, baby-text, mention label for text)
const text = await page.locator('select').allTextContents(); // to get all text from selectoption
console.log(text);
const count = await page.locator('select option').count(); // ('select option').count -to get total count of options
console.log(count);
});

test('MultipleDropdown',async({page}) => {
await page.goto("https://letcode.in/dropdowns");
await page.locator('#superheros').selectOption([{label:"Ant-Man"},{value:"aq"}]); //(superheros - id),in website 2 selected column present hence using ids of particular columns
const text = await page.locator('#superheros').allTextContents();
console.log(text);
const count = await page.locator('#superheros option').count();
console.log(count);
await page.waitForTimeout(5000);
});

//alert --> pop up handling

test('Alert',async({page}) => {
  await page.goto("https://letcode.in/alert");
  //await page.click('#prompt');
  
  page.once('dialog',async dialog =>{
    //expect(dialog.type()).toBe('confirm');
   // await dialog.dismiss();
    await dialog.accept();
   //await dialog.accept("value");
   //await dialog.message();
  });
   await page.click('#confirm');
   await page.waitForTimeout(3000);
  
  
});

test('Frame', async ({ page }) => {
 await page.goto("https://demoqa.com/frames");
 const outer = page.frameLocator('#frame1'); //iframe - id, search using //iframe in find option
 const outerLabel = await outer.locator('#sampleHeading').innerText();
 console.log("OuterFrameText",outerLabel);

 const inner = page.frameLocator('#frame2');
 const innerLabel = await inner.locator('#sampleHeading').innerText();
 console.log("innerFrameText",innerLabel);

});

test('Rightclick', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  //Right-click on the "Mobiles" link using text 
  await page.click('//a[text()=" Electronics "]', { button: 'right' });
  // Right-click on the "Mobiles" link using attributename and value
  await page.click('a[data-csa-c-content-id="nav_cs_mobiles"]', { button: 'right' });
  // Right-click on the "Mobiles" link using xpath of attributename and value with id
  await page.click('//a[@data-csa-c-content-id="nav_cs_mobiles"]', { button: 'right' });
  await page.waitForTimeout(3000);
   
});


test('MouseAction', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  // Right-click on "Mobiles" tab
  await page.locator('a[data-csa-c-content-id="nav_cs_mobiles"]').click({ button: 'right' });

  await page.mouse.move(200,300);

  await page.mouse.down({button:'right'});

  await page.waitForTimeout(6000);
});

test('allElementtext', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  await page.locator("//a[text()='Mobiles']").click();
  await page.locator("//span[text()='Mobile Broadband Devices']").click();
  const data = await page.locator("//div[@class='a-section octopus-pc-asin-title']");
  //using class findout no of index with same classand text of all index element
  await data.first().waitFor();
  const count = await data.count();
  console.log("Total Count: ",count);
  for(let i=0;i<count;i++){
     console.log(await data.nth(i).innerText());
  }

  await page.waitForTimeout(6000);

});

test('Framewithfill', async ({ page }) => {
  await page.goto('https://letcode.in/frame');

  // --- Recommended: frameLocator API (auto-awaits frame readiness) ---
  // Outer frame
  const outer = page.frameLocator('#firstFr');

  // Fill first & last name inside the outer frame
  await outer.locator('input[name="fname"]').fill('Muthu');
  await outer.locator('input[name="lname"]').fill('Kumar');

  // Inner (nested) frame inside the outer frame
  const inner = page.frameLocator('#iframe');
  

  // Fill email inside the inner frame
  await inner.locator('input[name="email"]').fill('muthu@example.com');


});

  
test('keyboard', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await page.locator('//input[@name="email"]').click();
  await page.keyboard.type('gomathi', {delay: 300}); //typing character one by one
  //await page.keyboard.down('Shift'); // instead shift, use caps letter directly using press or type method
  await page.keyboard.press('G'); //use for short keys and special keys and support only one character at a time
  await page.keyboard.press('O'); 
  await page.keyboard.press('M'); 
  await page.keyboard.press('A'); 
  await page.keyboard.press('T'); 
  await page.waitForTimeout(3000);
 // await page.keyboard.up('Shift');
   
});

test('blaze', async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");
  await page.locator("//a[text()='Log in']").click();
  await page.locator("//input[@id='loginusername']").fill("test.gomathi");
  await page.locator("//input[@id='loginpassword']").fill("test123");
  await page.locator("//button[text()='Log in']").click();
  await page.locator("//a[text()='Phones']").click();
  await page.locator("//a[text()='Samsung galaxy s6']").click();
  await page.locator("//a[text()='Add to cart']").click();
  page.once('dialog',async dialog =>{
    await dialog.accept();
  
  });
  await page.locator("//a[text()='Cart']").click();
  await page.locator("//button[text()='Place Order']").click();
  await page.locator("//input[@id='name']").fill("gomathi R");
  await page.locator("//input[@id='country']").fill("india");
  await page.locator("//input[@id='city']").fill("chennai");
  await page.locator("//input[@id='card']").fill("123456789");
  await page.locator("//input[@id='month']").fill("06");
  await page.locator("//input[@id='year']").fill("2026");
  await page.locator("//button[@onclick='purchaseOrder()']").click();
  await page.locator("//button[text()='OK']").click();
  await page.locator("(//button[@type='button'])[8]").click();
  await page.locator("//a[@id='logout2']").click();
  await page.waitForTimeout(3000);

});
