import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly deliveryAddress: Locator;
  readonly totalAmount: Locator;
  readonly placeOrderButton: Locator;

  constructor(private readonly page: Page) {
    this.deliveryAddress = page.locator('#address_delivery');
    this.totalAmount = page.getByRole('row', { name: 'Total Amount' }).locator('.cart_total_price');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
  }

  productRow(productName: string): Locator {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByRole('link', { name: productName, exact: true }) });
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}
