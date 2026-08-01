# decisoes/ — ADRs (Architecture Decision Records)

Um arquivo por decisão arquitetural. Curto, datado, **imutável**.

## O que é um ADR

O formato nasceu de um artigo de Michael Nygard em 2011 e virou o padrão de fato para registrar
decisões técnicas. A ideia é modesta e por isso funciona: em vez de tentar documentar o sistema
inteiro, você documenta **cada escolha, uma vez, no momento em que ela é feita**.

O problema que ele resolve é específico. Seis meses depois, alguém — você, um agente, um futuro
colaborador — olha um pedaço de código e pensa "por que isso está assim? Seria mais simples
daquele outro jeito". Sem registro, há duas saídas ruins: refazer a análise do zero, ou mudar e
descobrir do jeito difícil qual era a restrição que você não via.

O ADR responde isso em trinta segundos.

## O que merece um ADR

O teste: **a escolha tem alternativa real e consequência que dura?**

Merece:
- Escolher entre bibliotecas ou frameworks (Vitest vs Jest, Tailwind vs CSS Modules)
- Definir uma fronteira arquitetural (o que é Server Component, o que é Client)
- Adotar ou abandonar um padrão (como o estado é gerenciado, como erros sobem)
- Aceitar conscientemente uma limitação ou dívida técnica
- Decidir *não* fazer algo que parecia óbvio

Não merece:
- Escolha sem alternativa real (usar TypeScript num projeto que já é TypeScript)
- Detalhe de implementação reversível em cinco minutos
- Preferência de estilo que o linter já resolve

Na dúvida, escreva. Um ADR custa dez minutos; a decisão perdida custa uma tarde de arqueologia.

## A regra da imutabilidade

**ADR aceito nunca é editado.** Mudou de ideia? Crie um novo e marque o antigo:

```
ADR-0004  status: superseded by ADR-0011
ADR-0011  status: accepted    (menciona no contexto que substitui o 0004)
```

Isso parece burocrático até a primeira vez que salva você. O ADR antigo explica por que o código
ficou de um jeito por dois anos — apagá-lo apaga a explicação de todo o código daquele período.
Você quer a *sequência* de decisões, não só a última.

A única edição permitida no ADR aceito é mudar o campo `status` (e apenas para `deprecated` ou
`superseded`).

## Ciclo de vida

```
proposed  →  accepted  →  superseded    (substituído por outro ADR)
    ↓                 →  deprecated     (não vale mais, sem substituto)
 rejected             (considerado e recusado — mantenha! evita rediscutir)
```

`rejected` é subestimado. Registrar o que você **não** fez e por quê impede que a mesma ideia
volte a cada seis meses.

## Nomenclatura

`NNNN-titulo-em-kebab-case.md` — número sequencial de 4 dígitos, nunca reaproveitado.

```
0001-artefatos-de-run-versionados.md
0002-titulo-da-proxima-decisao.md
```

O número é o ID citável. Um agente escreve "conforme ADR-0002" e você sabe exatamente onde
conferir. Zeros à esquerda mantêm a ordem alfabética igual à cronológica.

## Formato

Use [`_template.md`](_template.md). As seções obrigatórias são poucas de propósito — ADR longo não
é escrito nem lido.

A seção que mais importa é **Consequências**, e é a que mais gente pula. Ela precisa listar o que
piora, não só o que melhora. Decisão sem custo registrado é propaganda, não análise — e quando o
custo aparecer na prática, você vai achar que foi surpresa em vez de escolha.

## Exemplo real

[`0001-artefatos-de-run-versionados.md`](0001-artefatos-de-run-versionados.md) registra uma
decisão de verdade deste projeto (a D5 do SPEC do frontend-MAS). Leia antes de escrever o
primeiro — mostra o nível de detalhe esperado melhor que qualquer instrução.
