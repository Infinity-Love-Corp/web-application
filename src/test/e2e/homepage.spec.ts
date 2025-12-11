import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle(/Web Application/i);
    
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should have a get started button', async ({ page }) => {
    await page.goto('/');
    
    // Check if the button exists
    const button = page.getByRole('button', { name: /get started/i });
    await expect(button).toBeVisible();
  });
});

