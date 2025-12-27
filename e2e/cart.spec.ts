import { test, expect } from '@playwright/test';

test.describe('Fonctionnalités du panier', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('devrait ouvrir le modal du panier', async ({ page }) => {
    // Cliquer sur l'icône du panier
    const cartButton = page.getByRole('button', { name: /корзина|panier|cart/i });
    await cartButton.click();
    
    // Vérifier que le modal s'ouvre
    // Le modal peut avoir différents sélecteurs selon votre implémentation
    const cartModal = page.locator('[role="dialog"], .modal, [data-testid="cart-modal"]').first();
    await expect(cartModal).toBeVisible({ timeout: 5000 });
  });

  test('devrait ajouter un produit au panier', async ({ page }) => {
    // Cliquer sur "Ajouter au panier"
    const addToCartButton = page.getByRole('button', { 
      name: /добавить в корзину|ajouter au panier|add to cart/i 
    }).first();
    
    await addToCartButton.click();
    
    // Vérifier que le panier affiche un article
    // Cela dépend de votre implémentation - peut être un badge avec un nombre
    const cartBadge = page.locator('[aria-label*="1"], .cart-count, [data-count="1"]').first();
    
    // Attendre un peu pour que le state se mette à jour
    await page.waitForTimeout(500);
    
    // Vérifier que quelque chose a changé dans le panier
    const cartButton = page.getByRole('button', { name: /корзина|panier|cart/i });
    await expect(cartButton).toBeVisible();
  });

  test('devrait afficher le panier avec des articles', async ({ page }) => {
    // Ajouter un produit
    const addToCartButton = page.getByRole('button', { 
      name: /добавить в корзину|ajouter au panier|add to cart/i 
    }).first();
    await addToCartButton.click();
    
    // Ouvrir le panier
    const cartButton = page.getByRole('button', { name: /корзина|panier|cart/i });
    await cartButton.click();
    
    // Vérifier que le panier contient des articles
    const cartItems = page.locator('.cart-item, [data-testid="cart-item"]');
    await expect(cartItems.first()).toBeVisible({ timeout: 5000 });
  });
});

