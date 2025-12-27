# Tests E2E avec Playwright

Ce dossier contient les tests end-to-end (E2E) pour le site LK-cosmetics.

## Structure des tests

- `homepage.spec.ts` - Tests de la page d'accueil
- `cart.spec.ts` - Tests des fonctionnalités du panier
- `navigation.spec.ts` - Tests de navigation et responsive

## Commandes disponibles

### Exécuter tous les tests
```bash
npm run test:e2e
```

### Interface utilisateur interactive
```bash
npm run test:e2e:ui
```
Ouvre une interface graphique pour exécuter et déboguer les tests.

### Tests en mode visible (headed)
```bash
npm run test:e2e:headed
```
Exécute les tests avec les navigateurs visibles (utile pour le débogage).

### Mode debug
```bash
npm run test:e2e:debug
```
Lance Playwright en mode debug avec l'inspecteur.

### Voir le rapport HTML
```bash
npm run test:e2e:report
```
Ouvre le rapport HTML des derniers tests exécutés.

## Exécuter des tests spécifiques

```bash
# Un seul fichier de test
npx playwright test e2e/homepage.spec.ts

# Un test spécifique
npx playwright test -g "devrait charger la page"

# Un navigateur spécifique
npx playwright test --project=chromium
```

## Configuration

La configuration se trouve dans `playwright.config.ts`. Les tests sont configurés pour :
- Démarrer automatiquement le serveur de développement
- Tester sur Chrome, Firefox, Safari et mobile
- Générer des screenshots en cas d'échec
- Créer des traces pour le débogage

## Écrire de nouveaux tests

Exemple de test :

```typescript
import { test, expect } from '@playwright/test';

test('mon test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/LK-cosmetics/i);
});
```

## Documentation

- [Documentation Playwright](https://playwright.dev)
- [API Playwright](https://playwright.dev/docs/api/class-playwright)

