const {test, expect} = require('@playwright/test')

test('UI automation', async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input.form-control").first().fill("Akash");
    await page.locator("[name='email']").fill("akash99@yopmail.com");
    await page.locator("#exampleInputPassword1").fill("akash99@yopmail.com");
    
    await page.locator(".form-check-label").first().check();
    await page.locator("[name='bday']").fill("1995-12-12");
    await page.locator("[type='submit']").click();
        
    
})