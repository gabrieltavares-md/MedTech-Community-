# auditorias/ — Diagnósticos do estado do sistema

Levantamento pontual e datado de como algo **está** num momento específico: qualidade de código,
acessibilidade, arquitetura, performance, dívida técnica.

## O que é, e por que é diferente de tudo o mais aqui

Uma auditoria responde *"como está hoje?"*. Note o contraste com as outras pastas:

| | Responde | Momento |
|---|---|---|
| `decisoes/` | Por que escolhemos X | Quando decide |
| `specs/` | Como vamos construir X | Antes de construir |
| `auditorias/` | **Como X está agora** | Depois de construído |
| `pendencias.md` | O que está aberto | Sempre |

No mercado isso aparece como *code audit*, *architecture review*, *tech debt assessment* ou
*accessibility audit*. Costuma ser feito quando alguém entra num projeto existente, antes de uma
refatoração grande, ou periodicamente como higiene.

## Auditoria é uma fotografia, não um documento vivo

Este é o ponto que faz a pasta funcionar — e é o mesmo princípio que rege os ADRs.

Uma auditoria vale **porque é datada e não se mexe nela**. "Em agosto de 2026, havia 7 violações
de contraste em `/ia`" é um fato permanente e comparável. Se você editar o arquivo conforme
corrige as coisas, perde a base de comparação: daqui a seis meses não dá para saber se melhorou
ou piorou, porque o retrato original foi apagado.

Auditou de novo? **Novo arquivo.** Duas auditorias do mesmo assunto em datas diferentes são
exatamente o que mostra progresso — ou a falta dele.

O que *é* vivo são as **ações** que saem dela: essas vão para `../pendencias.md` ou viram itens de
ciclo. A auditoria aponta; outro lugar acompanha.

## Nomenclatura

`AAAA-MM-DD-assunto.md`

```
2026-08-01-acessibilidade-ia.md
2026-09-15-arquitetura-componentes.md
```

Data primeiro mantém a ordem cronológica na listagem, que é como se lê auditoria.

## O que uma auditoria útil tem

**Escopo explícito.** O que foi olhado e o que **não** foi. Auditoria sem fronteira declarada leva
o leitor a assumir cobertura que não houve — o erro mais caro deste formato.

**Método.** Como foi levantado: ferramenta, comando, inspeção manual. Sem isso ninguém consegue
repetir e comparar depois.

**Achados com evidência.** Cada um com `arquivo:linha` e severidade. Achado sem localização é
opinião.

**Severidade honesta.** Se tudo é crítico, nada é. Uma escala simples (`bloqueante` /
`importante` / `menor`) já resolve.

**O que está bom.** Auditoria que só lista problema distorce a percepção do sistema e desmotiva
sem necessidade.

**Limitações do método.** O que a ferramenta não consegue ver. Exemplo real deste projeto: o axe
não avalia contraste em jsdom, e não consegue avaliar texto sob elemento decorativo posicionado —
sem essa ressalva, "0 violações" seria lido como "está tudo certo".

## Ainda não há auditorias aqui

Quando a primeira for escrita, um bom ponto de partida é o material já levantado na feature
`001-frontend-test-infra` (`specs/001-frontend-test-infra/baseline.md`), que mediu acessibilidade e
gates de verificação — e cujos achados estão hoje resumidos em `../pendencias.md`.
