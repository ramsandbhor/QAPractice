const {test, expect} = require("@playwright/test");

test('dashboard', async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("akash.kale12@yopmail.com");
    await page.locator("#userPassword").fill("Akash@123");
    await page.locator("#login").click();

    await page.waitForLoadState();

    await page.locator(".card-body").filter({hasText:"iphone 13 pro"}).getByRole("button",{name:" Add To Cart"}).click();
    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.getByText("Checkout").click();

    await page.getByPlaceholder("Select Country").pressSequentially("india");

    await page.getByRole("button",{name:"India"}).last().click();
    await page.getByText("Place Order ").click();
    

    const order = await page.getByText("iphone 13 pro").textContent();
    console.log(order);

})