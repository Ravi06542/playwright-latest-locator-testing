import {test, expect} from '@playwright/test'

test ('Login Test', async ({page})=>{
    // Launch browser
    // create a new page
    // Opne the login page
    await page.goto('http://127.0.0.1:5501/index.html');

    // Enter email
    await page.fill('input[name="email"]','abc@gmail.com');

    // Enter pasword
    await page.fill('input[name="password"]','secure123');

    // Click login button
    await page.click('#login');
});