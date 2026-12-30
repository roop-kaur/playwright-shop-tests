import { type Locator, type Page } from '@playwright/test';

type Card = { name: string; number: string; cvc: string; expiryMonth: string; expiryYear: string };

export class PaymentPage {
  readonly orderPlaced: Locator;

  constructor(private readonly page: Page) {
    this.orderPlaced = page.getByTestId('order-placed');
  }

  async pay(card: Card) {
    await this.page.getByTestId('name-on-card').fill(card.name);
    await this.page.getByTestId('card-number').fill(card.number);
    await this.page.getByTestId('cvc').fill(card.cvc);
    await this.page.getByTestId('expiry-month').fill(card.expiryMonth);
    await this.page.getByTestId('expiry-year').fill(card.expiryYear);
    await this.page.getByTestId('pay-button').click();
  }
}
