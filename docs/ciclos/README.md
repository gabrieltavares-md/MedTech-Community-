# ciclos/ — Blocos de trabalho datados

Um arquivo por ciclo: o que você se propôs a fazer num período, e o que de fato saiu.

É o análogo honesto de "sprint" para quem trabalha sozinho — sem as cerimônias que só fazem
sentido em time.

---

## O que é um sprint no mercado (e o que dele sobra aqui)

Sprint é o bloco de tempo fixo do **Scrum**, tipicamente de duas semanas. O ciclo completo tem
quatro cerimônias:

| Cerimônia | O que é | Serve para quem trabalha sozinho? |
|---|---|---|
| **Planning** | Time escolhe o que entra no sprint e estima o esforço | Parcialmente — escolher escopo é útil; estimar em story points, não |
| **Daily standup** | 15 min diários: o que fiz, o que farei, o que me bloqueia | Não. Existe para sincronizar pessoas |
| **Review / demo** | Mostrar o que ficou pronto para stakeholders | Não, salvo se houver alguém a quem mostrar |
| **Retrospectiva** | Time discute o que melhorar no processo | **Sim** — a mais valiosa das quatro, e a que times mais pulam |

Some-se a isso o vocabulário: **story points** (estimativa relativa de esforço), **velocity**
(quantos pontos o time entrega por sprint), **backlog** (fila priorizada), **burndown** (gráfico
do que falta).

**Quase tudo isso existe para resolver problemas de coordenação e previsibilidade entre pessoas.**
Story point existe porque humanos estimam mal em horas, e porque o gerente precisa projetar
entrega. Velocity existe para essa projeção. Nada disso tem função quando o time é você.

O que sobrevive à remoção do time são três coisas:

1. **Escopo fechado por período.** Decidir *o que não vai entrar* é o principal valor do sprint —
   e funciona sozinho tão bem quanto em time.
2. **Uma revisão ao final.** O que funcionou, o que não funcionou, o que muda no próximo.
3. **Prazo como forçador de decisão.** Trabalho sem fronteira temporal tende a se expandir.

Este diretório implementa esses três, e ignora o resto.

---

## Formato

`AAAA-MM-ciclo-N.md` ou `AAAA-MM-nome-curto.md`:

```
2026-08-ciclo-1.md
2026-09-pipeline-agentes.md
```

Use [`_template.md`](_template.md).

## Como usar sem virar burocracia

**Não estime em pontos ou horas.** Você não precisa projetar entrega para ninguém. Ordene por
prioridade e por dependência; pare quando o tempo acabar.

**Ciclo pode ser irregular.** Scrum insiste em duração fixa porque velocity só é comparável entre
sprints de mesmo tamanho — e você não usa velocity. Um ciclo pode durar dez dias e o seguinte
três semanas, conforme o trabalho.

**Escopo não entregue não é fracasso.** É informação sobre a sua estimativa. Passe para o próximo
ciclo ou devolva para `../pendencias.md` e siga.

**A retrospectiva é a parte que paga.** É onde você percebe padrões: "toda vez que pulo o
planejamento, refaço trabalho", "tarefas de front sempre levam o dobro do que imagino". Duas ou
três linhas honestas valem mais que um relatório.

**Se o ciclo virar peso, pare de usar.** Esta é a peça mais dispensável de `docs/` para quem
trabalha sozinho. `decisoes/` e `pendencias.md` dão retorno muito maior por unidade de esforço.
Se em dois meses você não estiver abrindo esta pasta, ela cumpriu o papel de te ensinar o conceito
e pode ficar vazia sem culpa.
