import { expect, test } from '@playwright/test';

test('the login page renders the form', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
});

test('the home page redirects to login without a token', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/\/login$/);
});
