import { test, expect } from '../fixtures/test';

const { USER_EMAIL, USER_PASSWORD } = process.env;

test('user can log in @smoke', async ({ loginPage }) => {
  test.skip(!USER_EMAIL || !USER_PASSWORD, 'Set USER_EMAIL and USER_PASSWORD in .env');

  await loginPage.goto();
  await loginPage.login(USER_EMAIL!, USER_PASSWORD!);
  await expect(loginPage.loggedInAs).toBeVisible();
});
