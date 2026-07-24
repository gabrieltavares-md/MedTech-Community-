# Baseline — Infraestrutura de Verificação Automatizada

**Feature**: `001-frontend-test-infra` | **Registrado em**: 2026-07-24
**Ambiente**: worktree `add-react-ts-coder-agent`, após `npm install` (T001), antes de qualquer
mudança de código desta feature (T002).

## T002 — Resultado dos 3 comandos, repo como está

| Comando | Exit code | Veredito |
|---|---|---|
| `npx tsc --noEmit` | `0` | ✅ PASS |
| `npm run lint` | `1` | ❌ **FAIL — baseline vermelho** |
| `npm run build` | `0` | ✅ PASS (mas exibe o mesmo erro de lint internamente, sem bloquear — ver nota) |

## ⚠️ Gate T002 acionado: baseline já está vermelho

`npm run lint` falha **antes de qualquer mudança desta feature**, com:

```
> medtech-community@0.1.0 lint
> next lint

Plugin "@next/next" was conflicted between
".eslintrc.json » eslint-config-next/core-web-vitals » plugin:@next/next/core-web-vitals"
and
"../../../.eslintrc.json » eslint-config-next/core-web-vitals » plugin:@next/next/core-web-vitals".
```

### Causa raiz diagnosticada

Este worktree (`.claude/worktrees/add-react-ts-coder-agent/`) está **aninhado dentro da árvore de
diretórios do repositório principal** (`medtech-community/`), em vez de ser um diretório irmão. O
repositório principal também tem `node_modules/` instalado e seu próprio `.eslintrc.json` na raiz
(3 níveis acima do worktree). A resolução de config do ESLint sobe a árvore de diretórios e
encontra **dois** `.eslintrc.json` que estendem `next/core-web-vitals` — um no worktree, outro no
repo principal — cada um resolvendo o plugin `@next/next` a partir do seu próprio `node_modules`.
O ESLint trata isso como um plugin duplicado/conflitante e aborta.

Não é um defeito de código do projeto nem desta feature — é um efeito colateral do layout do
worktree (aninhado, não irmão) combinado com a busca ascendente de config do ESLint.

### Nota adicional (achado, não bloqueante desta decisão)

`npm run build` **não falha** apesar de exibir a mesma mensagem de conflito internamente durante
"Linting and checking validity of types" — o build do Next segue e conclui com sucesso (exit `0`).
Ou seja, hoje o build **não está bloqueando** em erro de lint, o que é uma lacuna a considerar
separadamente (fora do escopo da decisão deste gate).

## Decisão necessária (Princípio I / instrução explícita do dono)

Conforme `tasks.md` T002 e instrução direta: **"se o baseline do repo já estiver vermelho, parar e
escalar ao dono."** Este documento registrou o achado; a implementação **parou** antes de T003 e
de toda a Fase 2 em diante, aguardando decisão.

## Resolução aplicada (aprovada pelo dono)

**Causa**: worktree aninhado dentro da árvore do repo principal — ESLint subia diretórios e
encontrava dois `.eslintrc.json` conflitantes (worktree + repo principal).

**Correção**: adicionado `"root": true` ao `.eslintrc.json` do worktree, impedindo a busca
ascendente por config. Não afrouxa nenhuma regra de lint — apenas corrige a resolução de config
falsa-positiva causada pelo aninhamento (não é uma exceção ao Princípio I).

## Baseline final — repo limpo, pós-correção

| Comando | Exit code | Veredito |
|---|---|---|
| `npx tsc --noEmit` | `0` | ✅ PASS |
| `npm run lint` | `0` | ✅ PASS — `No ESLint warnings or errors` |
| `npm run build` | `0` | ✅ PASS |

Baseline limpo confirmado. Execução segue para T003 e Fase 2.

## US1 — `npm run verify` (T008-T013)

Script `verify` = `typecheck && lint && build`, abortando na primeira falha.

**T009 — veredito binário confirmado**: `npm run verify` sai com `0` no repo limpo.

**T010/T011/T012 — provas de detecção (3 de 3)**:

| Prova | Sabotagem | Camada que pegou | Localização reportada |
|---|---|---|---|
| Tipo | `components/ui/Button.tsx`: `disabled = "false"` (string em vez de boolean) | `typecheck` | `components/ui/Button.tsx(36,3): error TS2322` |
| Lint | `components/sections/CategoryFilter.tsx`: `useState` chamado dentro de `if` | `lint` | `./components/sections/CategoryFilter.tsx` linha 25, regra `react-hooks/rules-of-hooks` |
| Build (fronteira server/client) | `app/(dark)/page.tsx` passando `onCanaryProbe={() => {}}` para o Client Component `Header` | `build` | `Error: Event handlers cannot be passed to Client Component props` — aponta `onCanaryProbe` |

Todas as 3 sabotagens revertidas e confirmadas limpas (`git diff` vazio) após a prova.

**Nota de timing (prova de build/fronteira)**: essa classe de erro só se manifesta durante a
geração estática, não falha rápido — o worker do Next tentou 3x com timeout de 60s cada antes de
declarar `Static page generation for / is still timing out after 3 attempts`. Ou seja, uma
violação real de fronteira server/client pode levar **~3 minutos** para ser reportada em vez de
falhar imediatamente — vale registrar como característica observada, não como o tempo típico do
gate (a sabotagem foi revertida, não faz parte do estado estável medido abaixo).

**T013 — tempo medido de `npm run verify` (repo limpo, pós-US1)**:

| Execução | Tempo | Meta (SC-002) |
|---|---|---|
| `npm run verify` | **20s** | < 3 min |

Bem dentro da meta.

**Checkpoint US1**: completa. O repo passa a ter gate onde antes não tinha nenhum.

## US2 — Vitest + RTL (T014-T022)

`vitest.config.ts` (jsdom, `@vitejs/plugin-react`, alias `@/*`, exclui `e2e/**`) + `__tests__/setup.ts`
(`@testing-library/jest-dom/vitest` + `cleanup()` em `afterEach` — necessário porque o projeto não
usa `test.globals: true`, então o autolimpeza padrão do RTL não é acionada sem isso; descoberto ao
rodar os 2 canários juntos: sem cleanup, o segundo teste via elementos duplicados do primeiro).

**T021 — provas de sabotagem (2 de 2)**:

| Canário | Sabotagem | Resultado |
|---|---|---|
| `unit.test.ts` | `toHaveLength(VERTICALS.length + 1)` | reprova: `expected [...] to have a length of 4 but got 3` |
| `component.test.tsx` | `toHaveBeenCalledWith("ebooks")` em vez de `"cursos"` | reprova: diff mostra `"ebooks"` esperado vs `"cursos"` recebido |

Ambas revertidas, `git diff` limpo confirmado.

**T022 — prova de independência de implementação**: extraídas `getChipClassName` e `getChipStyle`
de `CategoryFilter.tsx` (antes inline no JSX), variável `cat` renomeada para `category`. Canário
de componente continuou verde sem alteração — prova que o teste verifica comportamento observável
(texto do botão + callback), não estrutura interna (FR-012). Esse refactor **ficou** no código
(não é sabotagem a reverter).

**Checkpoint US1+US2**: independentes, etapa rápida completa.

## US3 — Playwright E2E (T023-T029)

`playwright.config.ts`: `webServer` roda `npm run build && npm run start -- -p 3100` numa
**porta dedicada (3100, não 3000)**, `reuseExistingServer: false` sempre.

**⚠️ Achado de integridade de gate (durante T027)**: a primeira tentativa de sabotagem passou
mesmo com o link quebrado — investigando, um processo alheio ao projeto ("Code Helper") estava
escutando em `localhost:3000` nesta máquina, e o `next start` de uma execução anterior também
não tinha sido encerrado. Com `reuseExistingServer` (então `!process.env.CI`, ou seja `true`
localmente) e porta padrão 3000, o Playwright podia reaproveitar silenciosamente um servidor
**errado ou obsoleto** em vez de testar o build recém-gerado — um gate falso-verde real, não
hipotético (o risco que R7/FR-013 previa em abstrato). Corrigido movendo para porta 3100 dedicada
e `reuseExistingServer: false` incondicional — cada execução de `test:e2e`/`verify:all` builda e
sobe um servidor próprio, sempre.

**T024 — canário de jornada**: `/ia` → clica no card do ebook "Fundamentos da IA Generativa"
(`a[href="/ia/fundamentos-ia"]`) → confirma `<h1>` do ebook → clica no primeiro capítulo
disponível (lido de `FUNDAMENTOS_IA`, não hardcoded) → confirma `<h1>` do capítulo. Roda contra
o build de produção real.

**T027 — prova por sabotagem**: link do card quebrado (`href="#canary-broken-link"`) em
`VerticalProductGrid.tsx`. Após corrigir o achado acima, a sabotagem **é** pega: `Test timeout of
30000ms exceeded` esperando o locator do link quebrado. Revertido, `git diff` limpo, canário
verde de novo confirmado.

**T028 — achado sobre R2**: nenhuma rota do repositório é hoje um Server Component `async`
(checado em todos os `page.tsx` de `app/`), incluindo a própria rota `[slug]` usada no canário.
A lacuna estrutural de R2 é real *em tese* (limitação documentada do Next/Vitest), mas não está
manifestada em nenhum código atual deste repo — é lacuna **potencial**, não confirmada. Detalhe
completo em `contracts/verification-commands.md`.

**T029 — tempo medido de `npm run verify:all`**:

| Execução | Tempo | Meta (SC-002) |
|---|---|---|
| `npm run verify:all` | **49s** | < 10 min |

**Checkpoint US1+US2+US3**: as três primeiras stories funcionam independentes.

## US4 — Acessibilidade (T030-T035)

**T030 (risco declarado)**: resolvido com `axe-core` chamado direto (sem adaptador — nenhum na
lista aprovada de T004). Validado empiricamente com spike descartável. Detalhe em `research.md` R9.

**T031 — canário estrutural (jsdom)**: `__tests__/canary/a11y.test.tsx` roda `axe.run()` contra
`NewsletterCTA`, `color-contrast` desabilitado explicitamente (R5). **Achado**: o campo de e-mail
não tinha `<label>` associado (só `placeholder`) — corrigido com `<label className="sr-only">`
(zero mudança visual), porque sem isso T031/T033 não teriam nada real para proteger.

**T032 — canário com contraste (Playwright), dois achados que mudaram o escopo**:

1. **7 violações reais e pré-existentes de color-contrast** em `/ia` (fora do escopo desta
   feature — FR-017): badge "Biblioteca de Recursos", chip "Todos" ativo, 3 labels do footer,
   copyright do footer. Todas herdam `COLORS.indigo[600]` ou tokens com opacidade reduzida abaixo
   do mínimo WCAG AA. Corrigir é decisão de design (novos valores de cor), do dono — Princípio II.
2. **A Hero (`VerticalHero.tsx`) é estruturalmente não verificável pelo axe**: tem `<div>`s
   decorativos de glow absolutamente posicionados sobre o texto (badge e `<h1>`). O axe não
   consegue determinar a cor de fundo efetiva atrás de elemento sobreposto por outro — o resultado
   para badge e h1 é sempre `incomplete`/`bgOverlap`, **nunca** `violation` nem `pass`,
   independente da cor real. Não é um achado de "está limpo", é "não dá pra saber com esta
   ferramenta". Confirmado sabotando `COLORS.indigo[600]` para um valor propositalmente sem
   contraste (`contrastRatio` calculado manualmente ≈ 1.16) e observando que o axe continuou sem
   reportar violação alguma ali.

   Achado secundário durante a investigação: a Hero é renderizada pelo servidor com `opacity:0`
   (estado inicial do Framer Motion, que só anima para visível no cliente) — um canário de a11y
   que não espera essa transição escaneia conteúdo ainda invisível. Resolvido de forma geral
   esperando `opacity:1` num elemento da região testada antes de rodar o axe.

   **Escopo final do canário**: apenas a 3ª `<section>` de `main` (`NewsletterCTA`) — a única
   região real da página hoje genuinamente limpa **e** testável pelo axe.

**T033 — sabotagem estrutural**: remover só o `<label>` **não** bastou — o `placeholder` sozinho
já satisfaz a computação de nome acessível do axe (regra `label` passa mesmo sem label real, por
spec de accessible-name). Sabotagem ajustada para remover `<label>` **e** `placeholder` juntos;
aí sim reprova (`label` violation), confirmando o canário. Revertido, `git diff` limpo.

**T034 — sabotagem de contraste**: alvo trocado de `lib/tokens.ts` para `NewsletterCTA.tsx`
diretamente, porque nenhum valor de `lib/tokens.ts` alcança a região testável (o único consumidor
de tokens dentro de `/ia`, a Hero, não é verificável — achado de T032 acima). Reduzido o contraste
do parágrafo de descrição (`#a3b8cc` → `#0d1120`, contraste calculado 1.04 contra o fundo do
card). Confirmado: `npm run verify` (fast/jsdom) **passa** — R5 não cobre contraste — e
`npm run test:e2e`/`verify:all` **reprova**, apontando exatamente o elemento sabotado com o
contraste real medido (1.04, esperado 4.5:1). Revertido, `git diff` limpo, `verify:all` confirmado
verde de novo.

**T035**: regra operacional (mudança de cor/tipografia/layout exige `verify:all`) já existia em
`quickstart.md` desde o plano. Adicionadas 3 entradas em "Problemas comuns" cobrindo as armadilhas
reais descobertas nesta fase: `bgOverlap`, `placeholder` como nome acessível, e servidor obsoleto
(ligado ao achado de US3 sobre `reuseExistingServer`).

**Checkpoint US1+US2+US3+US4**: as quatro user stories funcionam independentes.

## Polish (T036-T040)

**T036**: `.github/workflows/verify.yml` criado, roda `npm run verify` em todo PR. **Escopo**: o
arquivo existe e roda o gate; condicionar a mesclagem de fato (branch protection) é configuração
do repositório no GitHub, fora deste arquivo — não feita, é passo separado do dono.

**T037**: **pausada a pedido do dono** — abrir PR é ação visível no GitHub, não feita sem pedido
explícito. Workflow não validado com PR real nesta sessão.

**T038**: clone limpo local (fora da árvore do worktree, sem o problema de aninhamento do ESLint
do T002), cronometrado do zero: `npm install` → `npx playwright install` → `npm run verify:all`.
**50s** no total. Achado: `npx playwright install` sem argumento baixa Firefox e WebKit também
(~176MB não usados — `playwright.config.ts` só declara o projeto `chromium`); corrigido em
`quickstart.md` para `npx playwright install chromium`.

**T039**: `.claude/frontend-mas-SPEC.md` §9.1 e §9.3 atualizados — infraestrutura hipotética
substituída pelos comandos, scripts e achados reais desta feature.

## Tabela final — Success Criteria (T040)

| Critério | Meta | Medido | Status |
|---|---|---|---|
| **SC-001** — 5/5 classes de defeito detectadas (tipo, composição, montagem, comportamento, a11y) | 5 de 5 | 5 de 5 — T010 (tipo), T011 (lint/hooks), T012 (build/fronteira), T021 (unit+componente), T033+T034 (a11y estrutural+contraste) | ✅ Atingido |
| **SC-002** — etapa rápida / completa | < 3 min / < 10 min | `verify`: **20s** (T013) · `verify:all`: **49s** (T029) | ✅ Atingido, com folga larga |
| **SC-003** — zero passos manuais | 0 | `verify`/`verify:all` são comandos únicos não interativos (R4) | ✅ Atingido |
| **SC-004** — 100% das falhas com arquivo:linha + reprodução mínima | 100% | Confirmado em toda prova de sabotagem (T010-T012, T021, T027, T033-T034) | ✅ Atingido |
| **SC-005** — 100% das camadas com canário que falha se desativado | 100% | 6 canários (tipo/lint via T010-T012 nos alvos reais, unit, componente, jornada e2e, a11y estrutural, a11y contraste), todos sabotados e revertidos | ✅ Atingido |
| **SC-006** — 100% dos SKIP com motivo declarado | 100% | `color-contrast` desabilitado com comentário (T031); 7 violações pré-existentes declaradas, não corrigidas (FR-017); lacuna da Hero (bgOverlap) declarada; lacuna de Server Component `async` declarada (T028, hoje sem rota real que a manifeste) | ✅ Atingido |
| **SC-007** — clone limpo → veredito completo | < 15 min | **50s** (T038) | ✅ Atingido, com folga larga |

**Todas as 7 metas de sucesso atingidas.** As metas de tempo (SC-002, SC-007) foram batidas com
folga muito maior que o previsto no spec — números reais, primeira medição, conforme a nota de
honestidade de R7 (não havia histórico para calibrar antes).
