# Pendências — Infraestrutura de Verificação do Frontend (001-frontend-test-infra)

**Origem**: `/speckit-implement` da feature `001-frontend-test-infra`, 2026-07-24. US1–US4
completas e verificadas; Fase 7 (Polish) parcial. Relatório completo com números medidos em
`specs/001-frontend-test-infra/baseline.md` — este arquivo é só o resumo do que ficou em aberto.

## Exige decisão ou ação do dono

1. **T037 não feita** — validar `.github/workflows/verify.yml` abrindo um PR com defeito
   deliberado (deve reprovar) e um PR limpo (deve aprovar). Pausada na sessão porque abrir PR é
   ação visível no GitHub, não feita sem pedido explícito. Retomar quando quiser.

2. **Branch protection não configurada** — o workflow `verify.yml` roda em todo PR, mas hoje
   **não bloqueia merge de fato**. Isso é um ajuste em Settings → Branches no GitHub (exigir o
   check "Verify" antes de mesclar), fora do repositório — não é arquivo, é config remota.

3. **7 violações reais de contraste WCAG AA em `/ia`** (badge "Biblioteca de Recursos", chip
   "Todos" ativo, 3 labels do footer, copyright do footer) — débito de design system
   pré-existente, fora do escopo da feature por FR-017 (não cobrir código pré-existente).
   Corrigir exige escolher novos valores de cor — decisão do dono (Princípio II — Never-Invent).
   Detalhe completo: `specs/001-frontend-test-infra/baseline.md`, seção US4.

4. **RI-04 (endurecer `tsconfig.json`)** — ligar `noUncheckedIndexedAccess` e
   `exactOptionalPropertyTypes`. Deferido de propósito: ganho real de segurança, mas custo de
   correção no código existente — precisa ser onda própria, não misturada com outra feature.

5. **O pipeline frontend-MAS em si (4 agentes) ainda não foi construído.** A feature
   `001-frontend-test-infra` só entregou o pré-requisito **O2** de
   `.claude/frontend-mas-SPEC.md` §12. Faltam: **O1** (pesquisa App Router + probe de APIs,
   resolve os 🔎 da matriz), **O3** (refatorar `react-ts-coder.md`), **O4** (criar
   `frontend-planner` e `frontend-tester`), **O5** (criar `frontend-reviewer`), **O6** (run
   piloto + teste dos 3 defeitos injetados). Cada onda ainda pausa para aprovação antes da
   próxima, por Princípio III.

   **Atualização 2026-08-01:** a onda **O0 foi fechada** — as decisões D1–D6 (§3 do SPEC) foram
   respondidas e todas seguiram a recomendação, então nenhuma seção precisou ser reescrita.
   Decisões vigentes: stack de teste completa (D1), React 18 com APIs 19-only proibidas (D2),
   reviewer read-only sem `Write`/`Edit` (D3), handoff picotado manual (D4), runs versionados em
   `.claude/runs/<data>-<slug>/` (D5), piloto em componente novo de `components/sections/` (D6).
   **O1 está destravada e é o próximo passo** — roda em sessão própria, por metodologia SPEC.
   Nota: D2 **não** dispensa o probe `RI-05`, porque o App Router vendoriza React canary.

## Achados técnicos a lembrar (limitações a respeitar, não bugs a corrigir)

- **Hero (`components/sections/VerticalHero.tsx`) é estruturalmente não verificável pelo axe**:
  tem `<div>`s decorativos de glow absolutamente posicionados sobre o texto. O axe nunca consegue
  determinar a cor de fundo efetiva ali — sempre `incomplete`/`bgOverlap`, em qualquer camada,
  **independente da cor real**. Se algum dia quiser cobrir contraste da Hero automaticamente,
  precisa tirar o texto de trás do elemento decorativo (mudança de estrutura da própria Hero, não
  do teste).
- **Nenhuma rota `[slug]` hoje é Server Component `async` de fato** — a lacuna estrutural de R2
  (Vitest não cobre `async`) é **potencial**, não confirmada neste repositório. Só passa a valer
  se alguma rota `[slug]` futura buscar dado de forma assíncrona.
- **Sabotagem de "campo sem rótulo" no axe precisa remover o `placeholder` também** — ele
  sozinho já satisfaz a regra `label` do axe (é fonte válida de nome acessível pelo algoritmo de
  accessible-name), então testar essa classe de defeito exige zerar as duas coisas.
- **`reuseExistingServer: false` incondicional em `playwright.config.ts` é proposital** — um
  servidor obsoleto (ou até processo alheio ao projeto) na mesma porta pode mascarar sabotagem em
  E2E. Não reverter para `!process.env.CI` sem entender esse risco (achado real durante T027).
