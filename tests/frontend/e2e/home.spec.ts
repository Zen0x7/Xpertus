import { expect, test } from '@playwright/test';

test('la SPA muestra el título', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Empresa' })).toBeVisible();
});

test('una ruta profunda también carga la SPA', async ({ page }) => {
    await page.goto('/clientes');

    await expect(page.getByRole('heading', { name: 'Empresa' })).toBeVisible();
});
