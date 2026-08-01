# Roadmap

**Última atualização:** 2026-08-01

Intenção de médio prazo, em ordem de prioridade. **Não é compromisso nem cronograma** — é o que
faz sentido fazer a seguir, dado o que se sabe hoje.

A diferença para [`pendencias.md`](pendencias.md): pendência é o que está travado ou em aberto
*agora*; roadmap é a direção. Item de roadmap que começa a ser executado vira ciclo em
[`ciclos/`](ciclos/) ou entra em pendências.

**Por que sem datas:** prazo em roadmap de projeto pessoal ou vira ficção (a data passa e nada
acontece) ou vira pressão sem função. Ordem de prioridade carrega a informação útil — o que vem
antes do quê — sem fingir previsibilidade que não existe.

---

## Agora

**Concluir o pipeline frontend-MAS.** As decisões estão fechadas e a infraestrutura de teste está
pronta. Faltam as ondas O1 (grounding de App Router + probe de APIs), O3 (refatorar o coder), O4
(planejador e tester), O5 (reviewer) e O6 (run piloto com os três defeitos injetados).

O que destrava: nada. O1 pode começar.

## Em seguida

**Fechar o débito de acessibilidade do design system.** As 7 violações de contraste em `/ia` são
pré-existentes e exigem escolha de novas cores. Enquanto não resolvido, o gate de contraste passa
com débito conhecido — o que corrói a confiança no gate.

**Ligar a branch protection no GitHub.** O CI roda mas não bloqueia merge. É config remota, não
arquivo — e sem ela o gate é sugestão, não gate.

**Corrigir os dois root layouts duplicados** (T4 em `pendencias.md`). Não quebra nada hoje, mas é
uma armadilha esperando a primeira rota fora do grupo `(dark)`. Barato de corrigir agora, caro de
diagnosticar depois — a falha vai aparecer como comportamento estranho de layout, longe da causa.

## Depois / talvez

**Endurecer o `tsconfig.json`** (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`). Ganho
real, custo de correção no código existente. Onda própria quando houver folga.

**Migrar para o React 19.** Decisão D2 optou por permanecer no 18, e essa escolha continua certa
enquanto o pipeline não estiver rodando. Revisitar depois — e, se acontecer, vira ADR novo que
substitui o registro de D2.

---

## Fora de escopo (por enquanto)

Registrado para não voltar à discussão a cada dois meses:

- Performance budget / Lighthouse CI
- Visual regression testing
- i18n
- Gestão de estado global (Zustand/Redux) — nenhum presente hoje, e nada pede
- Data fetching de API externa — não há hoje
- Storybook
