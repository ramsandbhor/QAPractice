const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../PO/LoginPage");
const { Dashboard } = require("../PO/Dashboard");

test("dashboard", async ({ page }) => {
  const username = "akash.kale12@yopmail.com";
  const password = "Akash@123";
  const productName = "iphone 13 pro";

  const loginPage = new LoginPage(page);
  const dashboardPage = new Dashboard(page);

  await loginPage.goto();
  await loginPage.validLogin(username, password);

  // wait until products are actually rendered
  await page.locator(".card-body").first().waitFor();

  await dashboardPage.addToCart(productName);
  await dashboardPage.validCart(productName); // opens cart, verifies item, clicks Checkout

  await page.getByPlaceholder("Select Country").pressSequentially("india");
  await page.getByRole("button",{name:"India"}).last().click();
  await page.getByText("Place Order").click();

  await expect(page.locator(".hero-primary")).toHaveText(/thankyou for the order/i);
  const order = await page.getByText(productName).first().textContent();
  console.log(order);
});