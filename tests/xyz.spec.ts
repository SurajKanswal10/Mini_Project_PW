//import packages
import { test, expect, Browser, Page } from '@playwright/test';
 

 
test.describe('Amazon Search and Auth Verification', () => {
 
       test('Verify search results and sign-up error handling @smoke', async ({ page }) => {
        // Launch & Open Amazon
        await page.goto('https://www.amazon.com');
       
        // Search for "toys"
        const searchBox = page.locator('#twotabsearchtextbox');
        await searchBox.fill('toys/i');
 
        // Select the first option from search suggestions
        // we wait for suggestion to be visible
        const firstSuggestion = page.locator('.s-suggestion-container').first();
        await firstSuggestion.waitFor({ state: 'visible' });
        await firstSuggestion.click();
 
        // Verify title matches search topic
        await expect(page).toHaveTitle(/toys/i);
 
        // Verify if text Results for toys is displayed
        const resultsText = page.locator('span.a-color-state.a-text-bold');
        await expect(resultsText).toBeVisible();
 
        // 6. Click on "Sign In" link (Account & Lists)
        await page.locator('#nav-link-accountList').click();
 
        // Click on "Create your Amazon account"
        // Verify if "Continue" (Sign Up) button is disabled
        const continueBtn = page.locator('#continue');
        const isDisabled = await continueBtn.isDisabled();
        console.log(`Is Sign Up button disabled? ${isDisabled}`);
 
        // Enter invalid email (ex: abc@abc)
        await page.locator('#ap_email_login').fill('abc@abc');
        await continueBtn.click();
 
        // Capture respective error message
        const errorBox = page.locator('#invalid-email-alert');
        await expect(errorBox).toBeVisible();
        const errorMessage = await errorBox.innerText();
        console.log(`Error Message Captured: ${errorMessage.trim()}`);
 
        // Capture Screenshot
        const formattedDate = getFormattedDate();
      const screenshotPath = `screenshots/screenshot_${formattedDate}.png`;
      await page.screenshot({ path: screenshotPath, omitBackground: true, fullPage: true});
    });
});


// creating date format for screenshot
const getFormattedDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
};

