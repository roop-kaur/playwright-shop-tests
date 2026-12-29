import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ProductsPage } from '../pages/ProductsPage';
import { newCustomer, type Customer } from '../test-data/customer';

type ShopFixtures = {
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  loginPage: LoginPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  customer: Customer;
};

// Ads and the ad consent popup cover buttons at random, which makes tests flaky.
const AD_HOSTS = /googlesyndication|doubleclick|fundingchoicesmessages|googleadservices/;

export const test = base.extend<ShopFixtures>({
  page: async ({ page }, use) => {
    await page.route(AD_HOSTS, (route) => route.abort());
    await use(page);
  },
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  paymentPage: async ({ page }, use) => use(new PaymentPage(page)),
  // The shop saves the cart per account, so each test gets its own customer.
  // It is created through the API before the test and deleted after it.
  customer: async ({ request }, use) => {
    const customer = newCustomer();
    const created = await request.post('/api/createAccount', { form: customer });
    expect((await created.json()).responseCode).toBe(201);

    await use(customer);

    const { email, password } = customer;
    const deleted = await request.delete('/api/deleteAccount', { form: { email, password } });
    expect((await deleted.json()).responseCode).toBe(200);
  },
});

export { expect };
