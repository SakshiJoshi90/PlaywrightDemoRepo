import test, { expect } from '@playwright/test';
test('test',async ({ page }) => {

    await test.step('Navigating to URL', async () => {
        console.log('BASE_URL:', process.env.BASE_URL);
    await page.goto(`${process.env.BASE_URL}`);
    await page.getByRole('link', { name: 'Sign in' }).click();
  });

  await test.step('Enter username & password', async () => {
      await page.getByLabel('Username or email address').click();
      await page.getByLabel('Username or email address').fill(`${process.env.USER_NAME}`);
      await page.getByLabel('Password').click();
      await page.getByLabel('Password').fill(`${process.env.PASSWORD}`);
    });
  
    await test.step('Click on sign in', async () => {
      await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    });
  
    await test.step('Validate error message', async () => {
      await expect(page.getByRole('alert')).toContainText(`${process.env.ERROR_MSG}`);
    });
});