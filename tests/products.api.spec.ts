import { test, expect } from '@playwright/test';
import { blueTop } from '../test-data/products';

type Product = { id: number; name: string; price: string; brand: string };

test.describe('products API', () => {
  test('returns the product list', async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.responseCode).toBe(200);

    const product = body.products.find((p: Product) => p.name === blueTop.name);
    expect(product).toMatchObject({ price: `Rs. ${blueTop.price}`, brand: blueTop.brand });
  });

  test('search returns matching products', async ({ request }) => {
    const response = await request.post('/api/searchProduct', { form: { search_product: blueTop.name } });
    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.products.map((p: Product) => p.name)).toContain(blueTop.name);
  });

  // This API always answers with HTTP 200 and puts the real status in the body.
  test('search without a term is rejected', async ({ request }) => {
    const response = await request.post('/api/searchProduct');
    const body = await response.json();

    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('search_product parameter is missing');
  });
});
