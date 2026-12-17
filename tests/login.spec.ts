import {test, expect} from '@playwright/test';
import loginData from '../testdata/logindata.json'

test('login with json', async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.getByLabel('username').fill(loginData.Username);
    await page.getByLabel('password').fill(loginData.Password);
    await page.getByRole('button',{name:'Submit'}).click();


    await page.waitForTimeout(5000);



})