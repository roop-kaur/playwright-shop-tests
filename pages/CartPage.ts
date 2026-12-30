import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;
  readonly emptyMessage: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('#cart_info_table tbody tr');
    this.emptyMessage = page.getByText('Cart is empty!');
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  row(productName: string): Locator {
    return this.rows.filter({ has: this.page.getByRole('link', { name: productName, exact: true }) });
  }

  price(productName: string): Locator {
    return this.row(productName).locator('.cart_price');
  }

  quantity(productName: string): Locator {
    return this.row(productName).locator('.cart_quantity');
  }

  total(productName: string): Locator {
    return this.row(productName).locator('.cart_total');
  }

  async proceedToCheckout() {
    // For guests this opens a dialog through a click handler that is attached late.
    await this.page.waitForLoadState('load');
    await this.page.getByText('Proceed To Checkout').click();
  }

  async remove(productName: string) {
    const deleteButton = this.row(productName).locator('.cart_quantity_delete');
    await deleteButton.waitFor();
    // The shop attaches its click handlers late, so an earlier click would do nothing.
    await this.page.waitForLoadState('load');
    await deleteButton.click();
  }
}
