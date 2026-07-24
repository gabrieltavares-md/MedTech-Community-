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
