# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: readFromJsonFile.spec.ts >> Data Driven Testing Using JSON file in playwright : Cypress by Testers Talk
- Location: tests\readFromJsonFile.spec.ts:33:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Cypress by Testers Talk' }).first()
    - waiting for "https://www.google.com/search?q=Cypress+by+Testers+Talk&sca_esv=83bb3107f9e6e802&sxsrf=AKL5yDjsKCm98-F6msv_O3cZ0ObJNHz7VA%3A1797018084952&source=hp&ei=5FEca-vuNqHrmLQPwrHSsQg&iflsig=AHSINFcAAAAAaxxf9…" navigation to finish...
    - navigated to "https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3DCypress%2Bby%2BTesters%2BTalk%26sca_esv%3D83bb3107f9e6e802%26sxsrf%3DAKL5yDjsKCm98-F6msv_O3cZ0ObJNHz7VA%253A17970180849…"

```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - separator [ref=f3e3]
  - iframe [ref=f3e8]:
    - generic [ref=f4e2]:
      - generic [ref=f4e3]:
        - checkbox "I'm not a robot" [ref=f4e7]
        - generic [aria-hidden] [ref=f4e11]: I'm not a robot
      - generic [ref=f4e12]: reCAPTCHA
  - separator [ref=f3e9]
  - generic [ref=f3e10]:
    - text: About this page Our systems have detected unusual traffic from your computer network. This page checks to see if it's really you sending the requests, and not a robot.
    - link "Why did this happen?" [ref=f3e11] [cursor=pointer]:
      - /url: "#"
    - generic [ref=f3e12]: "IP address: 70.48.1.62Time: 2026-12-11T19:41:30ZURL: https://www.google.com/search?q=Cypress+by+Testers+Talk&sca_esv=83bb3107f9e6e802&sxsrf=AKL5yDjsKCm98-F6msv_O3cZ0ObJNHz7VA%3A1797018084952&source=hp&ei=5FEca-vuNqHrmLQPwrHSsQg&iflsig=AHSINFcAAAAAaxxf9IEdiB-7wp4k9a65wHOvXqZrffQg&uact=5&oq=Cypress+by+Testers+Talk&gs_lp=Egdnd3Mtd2l6IhdDeXByZXNzIGJ5IFRlc3RlcnMgVGFsazIFEAAYgAQyBRAAGO8FMggQABiJBRiiBDIFEAAY7wVI0wFQAFgAcAB4AJABAJgBdKABdKoBAzAuMbABALgBA8gBAPgBAZgCAaAChgGYAwDiAwQYACBd4gMEGAAgXuIDBBgAIF_iAwQYACBg4gMEGAAgYeIDBBgAIGKSBwMwLjGgB4wCsgcDMC4xuAeGAcIHAzMtMcgHDIAIAQ&sclient=gws-wiz&sei=6VEca4TuG4SsruEPlKPw8Qw"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import testData from '../test-data/qa/testdata.json';
  3  | 
  4  | type TestData = {
  5  |     TestDataSet1: {
  6  |         Skill1: string,
  7  |         Skill2: string,
  8  |         Skill3: string,
  9  |         Skill4: string,
  10 |         Skill5: string,
  11 |         Skill6: string,
  12 |         Skill7: string,
  13 |     },
  14 |     TestDataSet2: {
  15 |         Skill1: string,
  16 |         Skill2: string,
  17 |         Skill3: string,
  18 |         Skill4: string,
  19 |         Skill5: string,
  20 |         Skill6: string,
  21 |         Skill7: string,
  22 |     },
  23 | }
  24 | const typedTestData = testData as TestData;
  25 | 
  26 | /**
  27 |  * Author Testers Talk
  28 |  */
  29 | for (const dataSetName in typedTestData) {
  30 | 
  31 |     const skill = typedTestData[dataSetName as keyof TestData];
  32 | 
  33 |     test(`Data Driven Testing Using JSON file in playwright : ${skill.Skill2}`, { tag: ['@DataDrivenTesting'] }, async ({ page }) => {
  34 | 
  35 |         console.log(`Data set name : ${dataSetName}`);
  36 |         console.log(`Skill : ${skill.Skill1}`);
  37 |         console.log(`Skill : ${skill.Skill2}`);
  38 |         console.log(`Skill : ${skill.Skill3}`);
  39 |         console.log(`Skill : ${skill.Skill4}`);
  40 |         console.log(`Skill : ${skill.Skill5}`);
  41 |         console.log(`Skill : ${skill.Skill6}`);
  42 |         console.log(`Skill : ${skill.Skill7}`);
  43 | 
  44 |         // Go to URL
  45 |         await page.goto('https://www.google.com/');
  46 | 
  47 |         // Search with keywords
  48 |         await page.getByLabel('Search', { exact: true }).fill(skill.Skill2);
  49 |         await page.getByLabel('Search', { exact: true }).press('Enter');
  50 | 
  51 |         // Click on playlist
> 52 |         await page.getByRole('link', { name: skill.Skill2 }).first().click();
     |                                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  53 | 
  54 |         // Validate web page title 
  55 |         await expect(page).toHaveTitle(skill.Skill2 + '☑️ - YouTube');
  56 |     });
  57 | }
  58 | 
```