
import {test ,expect} from '@playwright/test';
import { Locator } from '@playwright/test';


test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

   // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);

  const username = page.locator('#user-name');
  const password = page.locator('#password');
  const loginButton = page.locator('#login-button');
  const inventoryItem = page.locator('//div[contains(@class,"inventory_item_name")]');
  const userNameValue: string = "standard_user";
  const passwordValue: string = "secret_sauce";

  await username.fill(userNameValue);
  await password.fill(passwordValue);

  await loginButton.click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 await expect(inventoryItem).toContainText(['Sauce Labs Backpack']);

});



