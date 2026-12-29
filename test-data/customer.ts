import { randomUUID } from 'node:crypto';

// Every call returns a new customer, so tests never share an account.
export function newCustomer() {
  return {
    name: 'Test Customer',
    email: `pw-${randomUUID()}@example.com`,
    password: randomUUID(),
    firstname: 'Test',
    lastname: 'Customer',
    address1: 'Teststrasse 1',
    city: 'Hannover',
    state: 'Niedersachsen',
    zipcode: '30159',
    country: 'Germany',
    mobile_number: '0000000000',
  };
}

export type Customer = ReturnType<typeof newCustomer>;
