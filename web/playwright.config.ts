import { defineConfig, devices } from "@playwright/test";

// Port dédié, et jamais de serveur réutilisé : `npm run dev` lit .env.local. Ici le
// serveur est démarré par Playwright avec les valeurs factices ci-dessous, qui
// priment sur .env.local : aucun appel ne part vers Supabase ou Stripe.
const PORT = 3200;

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.ts",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "bureau", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run dev -- --port ${PORT}`,
    url: `http://localhost:${PORT}/auth`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54399",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "cle-publique-de-test",
      SUPABASE_SERVICE_ROLE_KEY: "",
      STRIPE_SECRET_KEY: "",
      STRIPE_WEBHOOK_SECRET: "",
      NEXT_PUBLIC_APP_URL: `http://localhost:${PORT}`,
    },
  },
});
