import { test, expect } from '../fixtures/test';
import { testCard } from '../test-data/payment';
import { blueTop } from '../test-data/products';

test.describe('checkout as a logged-in customer', () => {
  const quantity = 2;

  test.beforeEach(async ({ customer, loginPage, productsPage, productDetailsPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(customer.email, customer.password);
    await expect(loginPage.loggedInAs).toBeVisible();

    await productsPage.goto();
    await productsPage.openProduct(blueTop.name);
    await productDetailsPage.addToCart(quantity);
    await productDetailsPage.viewCart();
    await cartPage.proceedToCheckout();
  });

  test('order review shows the address, product and total', async ({ customer, checkoutPage }) => {
    await expect(checkoutPage.deliveryAddress).toContainText(customer.address1);
    await expect(checkoutPage.deliveryAddress).toContainText(customer.city);
    await expect(checkoutPage.productRow(blueTop.name)).toHaveCount(1);
    await expect(checkoutPage.totalAmount).toHaveText(`Rs. ${blueTop.price * quantity}`);
  });

  test('customer can pay and place an order @smoke', async ({ checkoutPage, paymentPage, cartPage }) => {
    await checkoutPage.placeOrder();
    await paymentPage.pay(testCard);
    await expect(paymentPage.orderPlaced).toHaveText('Order Placed!');

    await cartPage.goto();
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});
