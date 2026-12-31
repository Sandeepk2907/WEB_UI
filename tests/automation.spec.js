const { test, expect } = require('@playwright/test');

test('Search and filter products', async({ page }) => {

    test.setTimeout(180000);

    // Step 1: Open website
    await page.goto('https://www.automationexercise.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    console.log('Step 1: Website opened successfully');

    // Step 2: Navigate to Products page
    await page.locator('a[href="/products"]').first().click();

    await page.waitForURL('**/products');

    await expect(page.locator('#search_product')).toBeVisible();

    console.log('Step 2: Products page opened');

    // Step 3: Search for Blue Top
    await page.locator('#search_product').fill('Blue Top');

    await page.locator('#submit_search').click();

    await expect(page.locator('.productinfo').first())
        .toBeVisible({ timeout: 15000 });

    console.log('Step 3: Searching for Blue Top');

    const productNames = await page.locator('.productinfo p').allInnerTexts();

    console.log('Search Results:');

    for (const name of productNames) {
        console.log(name);
    }

    // Step 4: Apply Polo brand filter
    const poloBrand = page.locator('a[href="/brand_products/Polo"]').first();

    await expect(poloBrand).toBeVisible({ timeout: 15000 });

    await poloBrand.click();

    await page.waitForURL('**/brand_products/Polo');

    console.log('Step 4: Polo brand filter applied');

    // Step 5: Verify brand products
    await expect(page.locator('.title'))
        .toContainText('Brand', { timeout: 15000 });

    const brandProducts = page.locator('.productinfo');

    await expect(brandProducts.first()).toBeVisible();

    console.log('Step 5: Brand-filtered products displayed');

    // Step 6: Check price range
    const priceRange = { min: 0, max: 1000 };

    const prices = await page.locator('.productinfo h2').allInnerTexts();

    console.log('Step 6: Checking product prices');

    let matchingProducts = 0;

    for (const priceText of prices) {

        const price = Number(priceText.replace(/[^\d.]/g, ''));

        if (price >= priceRange.min && price <= priceRange.max) {

            matchingProducts++;

            console.log('Matching price: ' + priceText);
        }
    }

    expect(matchingProducts).toBeGreaterThan(0);

    console.log('Step 7: Price range verification completed');

    console.log('----------------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('----------------------------------');

});