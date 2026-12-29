import { type Locator, type Page } from '@playwright/test';

export class ProductsPage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByPlaceholder('Search Product');
    // The search button only contains an icon, so it has no accessible name.
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = this.productCards.locator('.productinfo p');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  heading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  async openCategory(group: string, category: string) {
    const sidebar = this.page.locator('.category-products');
    await sidebar.locator(`a[href="#${group}"]`).click();
    await sidebar.locator(`#${group}`).getByRole('link', { name: category }).click();
  }

  async openProduct(name: string) {
    await this.productCards
      .filter({ has: this.page.getByText(name, { exact: true }) })
      .getByRole('link', { name: 'View Product' })
      .click();
  }
}
