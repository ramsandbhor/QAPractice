const {test, expect} = require("@playwright/test");

test('login', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("anshika@gmail.com");
    await page.locator("#password").fill("Iamking@000");
    await page.locator("[value='admin']").click();
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Teacher");
    await page.locator("[type='checkbox']").check();
    await page.locator("#signInBtn").click();

})

test('child window', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const docLink = page.locator("[href*='documents-request']");
    
    const [newPage]= await Promise.all(

    [
    context.waitForEvent('page'), // Listen for new page pending, rejected, fullfilled
    docLink.click(), // new page open here only
   

    ]) 
    const urltext = await newPage.locator(".red").textContent();
    console.log(urltext);
})

    
    






