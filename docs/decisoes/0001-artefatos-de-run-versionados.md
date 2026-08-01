# ADR-0001 — Artefatos de run do pipeline de agentes ficam versionados no git

- **Status:** accepted
- **Data:** 2026-08-01
- **Decidido por:** Gabriel Tavares
- **Relacionado:** `.claude/frontend-mas-SPEC.md` §5 (contratos de handoff) e §3 (decisão D5)

## Contexto

O pipeline frontend-MAS é composto por quatro agentes que rodam em sequência — planejador →
coder → teste → reviewer. Cada um produz um artefato Markdown: `01-plan.md`, `02-impl.md`,
`03-test.md`, `04-review.md`.

A restrição que define o problema: **os agentes não compartilham memória**. Um agente não lê o
contexto do anterior por continuidade de conversa — o arquivo é o único canal de handoff. O SPEC
formaliza isso em `RF-O-02`: *se não está escrito, não foi comunicado*.

Isso torna os artefatos parte da mecânica do sistema, não subproduto dela. A pergunta é onde eles
vivem depois que o run termina.

Duas opções estavam na mesa: um diretório versionado dentro do repositório, ou o diretório
efêmero de job (`$CLAUDE_JOB_DIR`), que desaparece com a sessão.

## Decisão

Os artefatos de cada run ficam em **`.claude/runs/<AAAA-MM-DD>-<slug>/`, versionados no git**.

O diretório é criado no primeiro run do pipeline (onda O6 do SPEC) — até lá não existe.

## Alternativas consideradas

**`$CLAUDE_JOB_DIR` (efêmero).** Manteria o repositório limpo de arquivos de processo e evitaria
a questão de quando limpar runs antigos. Perdida porque apaga o único registro de por que o código
ficou como ficou: sem o `01-plan.md`, não há como saber se a implementação divergiu do plano, e o
critério de aceite `CA-S-03` do SPEC — que exige os quatro artefatos preenchidos — ficaria sem
evidência durável.

**Versionar só o review final.** Considerada e descartada rapidamente: o review é a conclusão, mas
o plano é onde as decisões arquiteturais acontecem. Guardar só o fim descarta a parte mais cara.

## Consequências

**Positivas**
- O raciocínio de cada componente fica ao lado do código que ele gerou, no mesmo histórico do git.
- Diagnóstico retroativo vira possível: dado um defeito, dá para identificar em qual das quatro
  etapas ele nasceu.
- Os runs viram material de calibração — dá para melhorar o prompt dos agentes lendo o que eles
  de fato produziram, em vez de supor.
- `CA-S-03` passa a ser verificável.

**Negativas / custos aceitos**
- O repositório de produto passa a conter arquivos de processo; o histórico do git fica mais
  ruidoso.
- Exige higiene: runs abandonados ou de experimentos falhos acumulam se ninguém limpar.
- Artefatos podem conter trechos extensos de código citado, aumentando o tamanho do repo ao longo
  do tempo.

**Neutras / a observar**
- Ainda não há política de retenção. Se o volume incomodar, a resposta provável é arquivar runs
  antigos, não passar a apagá-los — mas isso é decisão futura, e viraria um novo ADR.
- Se em algum momento os artefatos passarem a conter dado sensível (credencial em log de erro,
  por exemplo), esta decisão precisa ser revisitada.
