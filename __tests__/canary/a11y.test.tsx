import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import axe from "axe-core";
import NewsletterCTA from "@/components/sections/NewsletterCTA";

// R5: a regra color-contrast não roda em jsdom (não há layout/renderização real —
// axe.run() devolve "incomplete", nunca "violation" nem "pass"). Desabilitada
// explicitamente aqui, e não em silêncio, para não dar falsa impressão de cobertura:
// contraste só é coberto pela camada de navegador (e2e/canary/a11y.spec.ts).
const AXE_OPTIONS: axe.RunOptions = {
  rules: { "color-contrast": { enabled: false } },
};

describe("NewsletterCTA — acessibilidade estrutural (axe-core em jsdom)", () => {
  it("não tem violações estruturais (rótulo, aria-*, role)", async () => {
    const { container } = render(<NewsletterCTA />);
    const results = await axe.run(container, AXE_OPTIONS);
    expect(results.violations).toHaveLength(0);
  });
});
