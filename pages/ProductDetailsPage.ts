import { type Locator, type Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly info: Locator;
  readonly name: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly addedDialog: Locator;

  constructor(private readonly page: Page) {
    this.info = page.locator('.product-information');
    this.name = this.info.getByRole('heading');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = this.info.getByRole('button', { name: 'Add to cart' });
    this.addedDialog = page.locator('#cartModal');
  }

  async addToCart(quantity = 1) {
    await this.quantityInput.fill(String(quantity));
    // The shop attaches its click handlers late, so an earlier click would do nothing.
    await this.page.waitForLoadState('load');
    await this.addToCartButton.click();
  }

  async viewCart() {
    await this.addedDialog.getByRole('link', { name: 'View Cart' }).click();
  }
}
