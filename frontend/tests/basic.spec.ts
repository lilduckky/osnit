import { test, expect } from '@playwright/test';

test('has title and search input', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Check title
  await expect(page.getByText('OSINT Intelligence Platform')).toBeVisible();

  // Check form elements
  const input = page.getByPlaceholder('Enter target (username, ip, domain...)');
  await expect(input).toBeVisible();

  const submitButton = page.getByRole('button', { name: 'Analyze' });
  await expect(submitButton).toBeVisible();
});
