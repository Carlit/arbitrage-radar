import { expect, test } from "@playwright/test";

test("l'accueil sans session mène à la page d'authentification", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Aucune session active.")).toBeVisible();
  await page.getByRole("link", { name: "Ouvrir la page d'authentification" }).click();
  await expect(page).toHaveURL(/\/auth$/);
  await expect(page.getByLabel("E-mail")).toBeVisible();
  await expect(page.getByLabel("Mot de passe")).toBeVisible();
  await expect(page.getByRole("button", { name: "Se connecter" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Créer un compte" })).toBeVisible();
});

test("une erreur d'authentification s'affiche au-dessus du formulaire", async ({ page }) => {
  await page.goto("/auth?error=Identifiants%20refus%C3%A9s");
  await expect(page.getByText("Identifiants refusés")).toBeVisible();
});
