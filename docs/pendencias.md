# Pendências abertas

**Última atualização:** 2026-08-01

Arquivo **vivo**: item resolvido sai daqui (e, se a resolução envolveu uma escolha com
consequência, vira um ADR em [`decisoes/`](decisoes/)). Ao contrário dos ADRs, este arquivo é
editado o tempo todo — ele descreve o presente, não o histórico.

Por que existe separado do `diario.md`: o diário conta o que **aconteceu**, este arquivo lista o
que **está em aberto agora**. Misturar os dois obriga a ler tudo para descobrir o que falta.

---

## Precisa de decisão sua

Coisas que não posso resolver sozinho — falta autoridade ou informação.

| # | Item | Contexto | Onde |
|---|---|---|---|
| P1 | **7 violações de contraste WCAG AA em `/ia`** — badge "Biblioteca de Recursos", chip "Todos" ativo, 3 labels do footer, copyright do footer | Débito de design system pré-existente. Corrigir exige escolher novos valores de cor, o que é decisão sua | `specs/001-frontend-test-infra/baseline.md`, seção US4 |
| P2 | **Branch protection não configurada** | O workflow `verify.yml` roda em todo PR mas **não bloqueia merge**. É config remota no GitHub (Settings → Branches), não arquivo do repo | — |

## Trabalho pendente

Coisas com caminho definido, esperando execução.

| # | Item | Depende de | Onde |
|---|---|---|---|
| T1 | **Onda O1 do frontend-MAS** — pesquisa de grounding do App Router (`RI-06`) + probe de disponibilidade de APIs (`RI-05`) | Nada. Destravada em 2026-08-01 com as decisões D1–D6 | `.claude/frontend-mas-SPEC.md` §12 |
| T2 | **Ondas O3–O6 do frontend-MAS** — refatorar o coder, criar planejador/tester/reviewer, run piloto | T1 | idem |
| T3 | **Validar o CI com PR de teste** (T037 da feature 001) — abrir um PR com defeito deliberado (deve reprovar) e um limpo (deve aprovar) | Pausada por ser ação visível no GitHub | `.claude/agent-memory/pendencias-frontend-test-infra.md` |
| T4 | **Corrigir os dois root layouts duplicados** — `app/layout.tsx` e `app/(dark)/layout.tsx` renderizam cada um seu próprio `<html>`/`<body>` | Nada | `app/layout.tsx:38-42` e `app/(dark)/layout.tsx:35-39` |

### T4 — detalhe

No App Router, só o root layout mais externo deveria renderizar `<html>`/`<body>`. Aqui os dois
renderizam. **Funciona hoje** apenas porque todas as rotas resolvem através do grupo `(dark)` —
não existe `app/page.tsx`. No dia em que surgir uma página fora desse grupo (um `(light)`, por
exemplo), o aninhamento de layout não vai se comportar como esperado.

Foi identificado em 2026-07-24 durante a escrita do `CLAUDE.md`. A seção que o descrevia foi
**deliberadamente removida** do `CLAUDE.md` (commit `2dded84`) para não documentar um defeito como
comportamento esperado — a intenção registrada era corrigir primeiro. A correção não aconteceu, e
até 2026-08-01 a pendência só existia na mensagem daquele commit. Está aqui agora para não
depender disso.

Quando for corrigido, a decisão de qual layout mantém o `<html>`/`<body>` merece um ADR.

## Opcional / quando fizer sentido

| # | Item | Nota |
|---|---|---|
| O1 | **Endurecer o `tsconfig.json`** — ligar `noUncheckedIndexedAccess` e `exactOptionalPropertyTypes` | Ganho real de segurança de tipos, mas exige corrigir código existente. Deve ser onda própria, não misturada com feature |

---

## Limitações conhecidas (não são bugs a corrigir)

Registradas para ninguém tentar "consertar" o que é limitação de ferramenta:

- **`VerticalHero.tsx` é estruturalmente não verificável pelo axe.** Tem `<div>`s decorativos de
  glow absolutamente posicionados sobre o texto; o axe nunca consegue determinar a cor de fundo
  efetiva — retorna `incomplete`/`bgOverlap` em qualquer camada, independente da cor real. Cobrir
  contraste da Hero exigiria mudar a estrutura do componente, não o teste.
- **`placeholder` satisfaz a regra `label` do axe.** É fonte válida de nome acessível pelo
  algoritmo. Testar "campo sem rótulo" exige remover o `placeholder` também.
- **`reuseExistingServer: false` incondicional no `playwright.config.ts` é proposital.** Um
  servidor obsoleto na mesma porta pode mascarar sabotagem em E2E — gate falso-verde. Não reverter
  para `!process.env.CI` sem entender esse risco.
- **Nenhuma rota `[slug]` é Server Component `async` hoje.** A limitação conhecida do Vitest com
  componentes `async` é potencial neste repo, não ativa. Passa a valer se alguma rota futura
  buscar dado de forma assíncrona.
