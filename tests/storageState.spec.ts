import {test, expect} from '@playwright/test';

test('validate product page', async({page})=>{
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');


    await page.waitForTimeout(5000);
})

test('validate cart page', async({page})=>{
    await page.goto('https://www.saucedemo.com/inventory.html');


    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    


    await page.waitForTimeout(5000);
})

