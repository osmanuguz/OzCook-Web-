import { test, expect } from '@playwright/test';

test.describe('OzCook Web E2E Smoke Tests', () => {
  test('ana sayfa yüklenir ve temel navigasyon görünür', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#root')).toBeVisible();
    await expect(page.locator('body')).toContainText(/OzCook|Tarif/i);
  });
});
