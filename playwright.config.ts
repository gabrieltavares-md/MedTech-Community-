import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3100",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Porta dedicada (não 3000): evita colidir com qualquer outro processo
    // local já escutando na porta padrão. reuseExistingServer sempre falso:
    // execução por agente (FR-011) exige testar contra o build que acabou de
    // ser gerado, nunca contra um servidor obsoleto deixado por uma execução
    // anterior (achado: um servidor "Code Helper" alheio ao projeto respondia
    // em localhost:3000 nesta máquina e mascarou uma sabotagem em T027).
    command: "npm run build && npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: false,
    timeout: 180 * 1000,
  },
});
