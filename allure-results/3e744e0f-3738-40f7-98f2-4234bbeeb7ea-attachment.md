# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: readFromENVfile.spec.ts >> test
- Location: tests\readFromENVfile.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "${process.env.BASE_URL}", waiting until "load"

```

# Test source

```ts
  1  | import test, { expect } from '@playwright/test';
  2  | test('test',async ({ page }) => {
  3  | 
  4  |     await test.step('Navigating to URL', async () => {
  5  |         console.log('BASE_URL:', process.env.BASE_URL);
> 6  |     await page.goto('${process.env.BASE_URL}');
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  7  |     await page.getByRole('link', { name: 'Sign in' }).click();
  8  |   });
  9  | 
  10 |   await test.step('Enter username & password', async () => {
  11 |       await page.getByLabel('Username or email address').click();
  12 |       await page.getByLabel('Username or email address').fill('${process.env.USER_NAME}');
  13 |       await page.getByLabel('Password').click();
  14 |       await page.getByLabel('Password').fill('${process.env.PASSWORD}');
  15 |     });
  16 |   
  17 |     await test.step('Click on sign in', async () => {
  18 |       await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  19 |     });
  20 |   
  21 |     await test.step('Validate error message', async () => {
  22 |       await expect(page.getByRole('alert')).toContainText('${process.env.ERROR_MSG}');
  23 |     });
  24 | });
```