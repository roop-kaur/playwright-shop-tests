import { test, expect } from '../fixtures/test';
import { blueTop } from '../test-data/products';

test('new customer has an empty cart', async ({ cartPage }) => {
  await cartPage.goto();

  await expect(cartPage.emptyMessage).toBeVisible();
});

test.describe('cart with a product', () => {
  const quantity = 3;

  test.beforeEach(async ({ productsPage, productDetailsPage }) => {
    await productsPage.goto();
    await productsPage.openProduct(blueTop.name);
    await productDetailsPage.addToCart(quantity);
    await productDetailsPage.viewCart();
  });

  test('cart shows the right price, quantity and total @smoke', async ({ cartPage }) => {
    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.price(blueTop.name)).toHaveText(`Rs. ${blueTop.price}`);
    await expect(cartPage.quantity(blueTop.name)).toHaveText(String(quantity));
    await expect(cartPage.total(blueTop.name)).toHaveText(`Rs. ${blueTop.price * quantity}`);
  });

  test('customer can remove a product from the cart', async ({ cartPage }) => {
    await cartPage.remove(blueTop.name);

    await expect(cartPage.rows).toHaveCount(0);
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});
