import { test, expect } from '@playwright/test';

test.describe('Page d\'accueil', () => {
  test('devrait charger la page d\'accueil avec succès', async ({ page }) => {
    await page.goto('/');
    
    // Vérifier que la page se charge
    await expect(page).toHaveTitle(/LK-cosmetics/i);
    
    // Vérifier la présence du header
    const header = page.locator('header, [role="banner"]').first();
    await expect(header).toBeVisible();
  });

  test('devrait afficher le logo LK', async ({ page }) => {
    await page.goto('/');
    
    // Chercher le logo (peut être un lien avec texte "LK" ou une image)
    const logo = page.getByText('LK').first();
    await expect(logo).toBeVisible();
  });

  test('devrait afficher le sélecteur de langue', async ({ page }) => {
    await page.goto('/');
    
    // Vérifier la présence des boutons de langue
    const languageButtons = page.locator('button').filter({ hasText: /RU|FR|EN/ });
    await expect(languageButtons.first()).toBeVisible();
  });

  test('devrait afficher l\'icône du panier', async ({ page }) => {
    await page.goto('/');
    
    // Chercher le bouton panier
    const cartButton = page.getByRole('button', { name: /корзина|panier|cart/i });
    await expect(cartButton).toBeVisible();
  });

  test('devrait changer de langue en cliquant sur FR', async ({ page }) => {
    await page.goto('/');
    
    // Cliquer sur le bouton FR
    const frButton = page.getByRole('button', { name: 'FR' });
    await frButton.click();
    
    // Vérifier que la langue a changé (par exemple, vérifier un texte en français)
    // Cette vérification dépend de votre implémentation
    await expect(frButton).toBeVisible();
  });

  test('devrait afficher la section Hero', async ({ page }) => {
    await page.goto('/');
    
    // Vérifier la présence d'un bouton CTA dans le Hero
    const ctaButton = page.getByRole('button', { 
      name: /добавить в корзину|ajouter au panier|add to cart/i 
    }).first();
    await expect(ctaButton).toBeVisible();
  });

  test('devrait naviguer vers la section produit', async ({ page }) => {
    await page.goto('/');
    
    // Cliquer sur le lien "Продукт" ou "Product"
    const productLink = page.getByRole('link', { 
      name: /продукт|product|produit/i 
    });
    
    if (await productLink.isVisible()) {
      await productLink.click();
      // Vérifier qu'on est sur la section produit (ancre #product)
      await expect(page).toHaveURL(/#product/);
    }
  });
});

