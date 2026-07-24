import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Roda contra um navegador real (não jsdom), então cobre color-contrast de fato —
// o que __tests__/canary/a11y.test.tsx explicitamente não cobre (R5). /ia é uma
// vertical dark-mode, onde o risco de contraste insuficiente é maior.
//
// Escopo: apenas a 3ª <section> de `main` (NewsletterCTA). Dois achados reais
// (fora do escopo desta feature por FR-017) tiraram o resto da página do
// escopo testável:
//   1. A 2ª seção (biblioteca de recursos + filtro + grid) e o <footer> têm 7
//      violações reais e pré-existentes de color-contrast — herdam
//      `COLORS.indigo[600]`/tokens de opacidade reduzida de `lib/tokens.ts`
//      abaixo do mínimo WCAG AA. Débito de design system: corrigir exige
//      escolher novos valores de cor, decisão do dono (Princípio II).
//   2. A Hero (1ª seção) tem `<div>`s decorativos de glow, absolutamente
//      posicionados sobre o texto (badge e h1). O axe não consegue determinar
//      a cor de fundo efetiva atrás de texto sobreposto por outro elemento —
//      badge e h1 sempre voltam "incomplete"/"bgOverlap", nunca "violation"
//      nem "pass", **independente da cor real**. Ou seja: o contraste da Hero
//      é estruturalmente não verificável por esta ferramenta, não é "limpo".
// NewsletterCTA não tem nenhum dos dois problemas — é a única região da
// página real, hoje, que é genuinamente limpa E testável.
test("no accessibility violations on the NewsletterCTA section of /ia, including color-contrast", async ({
  page,
}) => {
  await page.goto("/ia");

  const results = await new AxeBuilder({ page })
    .include("main > section:nth-of-type(3)")
    .analyze();

  expect(results.violations).toEqual([]);
});
