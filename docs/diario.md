# Diário de engenharia

Log cronológico do que aconteceu no projeto — **mais recente no topo**.

Formato de cada entrada: data, o que foi feito, e o que ficou em aberto. Curto de propósito: o
diário compete com o trabalho pelo seu tempo, e se custar caro você para de escrever.

**O que vai aqui:** o que aconteceu e quando.
**O que não vai:** o *porquê* de uma escolha (isso é [`decisoes/`](decisoes/)) nem o que está
pendente (isso é [`pendencias.md`](pendencias.md)). Aqui é o fio da história; os outros arquivos
são a referência.

Vale registrar também o que **não** funcionou — tentativa abandonada, caminho que se mostrou
errado. É a informação que ninguém anota e que todo mundo gostaria de ter depois.

---

## 2026-08-01

- **Decisões D1–D6 do frontend-MAS respondidas**, todas seguindo a recomendação do SPEC. Onda O0
  fechada, O1 destravada. Registrado em `.claude/frontend-mas-SPEC.md` §3 e no arquivo de
  pendências da feature 001.
- Decisões vigentes: stack de teste completa (D1), React 18 com APIs 19-only proibidas (D2),
  reviewer read-only (D3), handoff picotado manual (D4), runs versionados (D5), piloto em
  componente novo (D6).
- **Criada a estrutura `docs/`** — decisões (ADR), specs, ciclos, pendências, roadmap e este
  diário.
- **Criada a skill `decisoes-interativas`** em `~/Dev/skills-workspace/` — gera artefato
  interativo para responder decisões em aberto de um SPEC/ADR/plano.
- **Consolidado o worktree `enchanted-noodling-scroll`** neste branch. Ele continha apenas o
  `CLAUDE.md` (guia de arquitetura do repo, escrito em 2026-07-24) em dois commits isolados, que
  se perderiam num merge parcial. Mesclado com `git merge`, preservando histórico e autoria.
- **Registrada a pendência T4** — os dois root layouts duplicados (`app/layout.tsx` e
  `app/(dark)/layout.tsx` renderizam cada um seu `<html>`/`<body>`). O defeito era conhecido desde
  24/07 mas só existia na mensagem do commit `2dded84`; agora está em `pendencias.md`.
- **Próximo passo:** onda O1 (pesquisa de App Router + probe de APIs), em sessão própria conforme
  a metodologia SPEC do workspace.

## 2026-07-24

- **Feature `001-frontend-test-infra` concluída** — infraestrutura de verificação do frontend
  entregue e verde: `typecheck`, `test` (Vitest + RTL + a11y estrutural), `test:e2e` (Playwright +
  a11y com contraste), `verify`/`verify:all` e CI em `.github/workflows/verify.yml`.
- Executada fora de ordem por decisão do dono: era a onda O2 do SPEC do frontend-MAS, feita antes
  de O1.
- **Achados que viraram limitação registrada** (ver `pendencias.md`): `color-contrast` não funciona
  em jsdom; `placeholder` sozinho satisfaz a regra `label` do axe; a Hero é estruturalmente não
  verificável pelo axe por causa dos elementos decorativos sobre o texto.
- Ficou pendente: validar o CI com um PR de teste (T037) e configurar branch protection.

## 2026-07-24 (antes)

- **SPEC do frontend-MAS escrito** — especificação do pipeline de 4 agentes (planejador → coder →
  teste → reviewer), com matriz de requisitos de React e TypeScript, contratos de handoff e plano
  de ondas O0–O7.
