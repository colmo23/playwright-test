// tests/login.spec.ts
  import { test, expect } from '@playwright/test';

  test('login flow', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('login error flow', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('#email', 'test');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/login');
  });
