import { test, expect } from '../fixtures/test';
import { blueTop } from '../test-data/products';

test.beforeEach(async ({ productsPage }) => {
  await productsPage.goto();
});

test('search finds a product by its name @smoke', async ({ productsPage }) => {
  await productsPage.search(blueTop.name);

  await expect(productsPage.heading('Searched Products')).toBeVisible();
  await expect(productsPage.productNames.filter({ hasText: blueTop.name })).toHaveCount(1);
});

test('search for an unknown product shows no results', async ({ productsPage }) => {
  await productsPage.search('no-such-product-xyz');

  await expect(productsPage.heading('Searched Products')).toBeVisible();
  await expect(productsPage.productCards).toHaveCount(0);
});

test('customer can browse a category', async ({ productsPage }) => {
  await productsPage.openCategory('Women', 'Tops');

  await expect(productsPage.heading('Women - Tops Products')).toBeVisible();
  await expect(productsPage.productNames.filter({ hasText: blueTop.name })).toHaveCount(1);
});

test('product page shows price, category, stock and brand', async ({ productsPage, productDetailsPage }) => {
  await productsPage.openProduct(blueTop.name);

  await expect(productDetailsPage.name).toHaveText(blueTop.name);
  await expect(productDetailsPage.info).toContainText(`Rs. ${blueTop.price}`);
  await expect(productDetailsPage.info).toContainText(`Category: ${blueTop.category}`);
  await expect(productDetailsPage.info).toContainText('Availability: In Stock');
  await expect(productDetailsPage.info).toContainText(`Brand: ${blueTop.brand}`);
});
