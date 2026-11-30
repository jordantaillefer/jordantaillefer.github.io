import { expect, test } from '@playwright/test';

test.describe('Kauri en vitrine', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('Kauri a sa propre section, juste après Pilote', async ({ page }) => {
    const ids = await page.locator('main > section').evaluateAll((sections) => sections.map((s) => s.id));
    expect(ids.indexOf('kauri')).toBe(ids.indexOf('pilote') + 1);
    await expect(page.locator('#kauri h2')).toContainText('Kauri');
  });

  test('le menu mène à Kauri', async ({ page }) => {
    await expect(page.locator('header a[href="#kauri"]').first()).toBeAttached();
  });

  test('les cartes affichées dans Claude ont un texte alternatif', async ({ page }) => {
    const images = page.locator('#kauri img');
    expect(await images.count()).toBeGreaterThanOrEqual(3);
    for (const alt of await images.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('alt') ?? ''))) {
      expect(alt.length).toBeGreaterThan(10);
    }
  });

  test('sans animation, la conversation est complète et la carte visible', async ({ page }) => {
    const chat = page.locator('#kauri [data-chat]');
    await expect(chat.locator('[data-step]').last()).toBeVisible();
    await expect(chat.locator('img')).toBeVisible();
  });

  test('lien vers kauri-fit.ai', async ({ page }) => {
    await expect(page.locator('#kauri a[href="https://kauri-fit.ai"]')).toBeAttached();
  });

  test('le hero montre Pilote et Kauri', async ({ page }) => {
    const stats = page.locator('#hero .stats');
    await expect(stats).toContainText('Pilote');
    await expect(stats).toContainText('Kauri');
  });

  test("Kauri n'est pas répété dans la grille des projets perso", async ({ page }) => {
    await expect(page.locator('#projets [data-project="kauri"]')).toHaveCount(0);
  });
});
