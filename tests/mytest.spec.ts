import {test,expect} from '@playwright/test';

test("validate page title",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    let url:string=await page.url();
    console.log("URL is: "+url);
    await expect(page).toHaveURL("https://www.flipkart.com");

});

test("validate text",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await expect(page.getByText("Flipkart Minutes: Groceries and Gadgets in a Flash")).toBeVisible();
})