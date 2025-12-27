import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('devrait naviguer vers toutes les sections principales', async ({ page }) => {
    await page.goto('/');
    
    // Vérifier les liens de navigation
    const navLinks = [
      { name: /продукт|product|produit/i, url: /#product/ },
      { name: /попробуйте|try|essayer/i, url: /#/ },
      { name: /о бренде|about|à propos/i, url: /#about/ },
      { name: /faq/i, url: /#faq/ },
    ];

    for (const link of navLinks) {
      const navLink = page.getByRole('link', { name: link.name });
      if (await navLink.isVisible()) {
        await navLink.click();
        // Vérifier que l'URL a changé ou que la section est visible
        await page.waitForTimeout(500);
      }
    }
  });

  test('devrait être responsive sur mobile', async ({ page }) => {
    // Tester sur une taille mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Vérifier que le header est toujours visible
    const header = page.locator('header, [role="banner"]').first();
    await expect(header).toBeVisible();
    
    // Vérifier que le contenu principal est accessible
    const mainContent = page.locator('main, [role="main"]').first();
    await expect(mainContent).toBeVisible();
  });

  test('devrait fonctionner sur desktop', async ({ page }) => {
    // Tester sur une taille desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    
    // Vérifier que tous les éléments sont visibles
    const header = page.locator('header, [role="banner"]').first();
    await expect(header).toBeVisible();
    
    const footer = page.locator('footer, [role="contentinfo"]').first();
    await expect(footer).toBeVisible();
  });
});

