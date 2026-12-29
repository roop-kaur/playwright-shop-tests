import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ProductsPage } from '../pages/ProductsPage';

type ShopFixtures = {
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  loginPage: LoginPage;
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
});

export { expect } from '@playwright/test';
