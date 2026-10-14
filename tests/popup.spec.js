const {test, expect} = require('@playwright/test');

test('popup', async({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();

await page.locator("#hide-textbox").click();

await expect(page.locator("#displayed-text")).toBeHidden();

await page.locator("#confirmbtn").click();
page.on('dialog',dialog=> dialog.accept());

await page.locator('#mousehover').hover();
//await page.locator("[text='Top']").click();


const frame = page.frameLocator("courses-iframe");
await frame.getByRole('link', { name: 'Courses' }).click(); // failing for clicking on frame

})