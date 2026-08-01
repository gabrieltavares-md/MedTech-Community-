# specs/ — Documentos de desenho (RFC / design doc)

Documento longo escrito **antes** de construir algo grande. Um por assunto, em subpasta própria.

## O que é

No mercado isso aparece com três nomes para a mesma coisa: **RFC** (Request for Comments, herdado
da IETF e adotado por Rust, Python, Oxide), **design doc** (tradição do Google) ou **spec**. A
função é idêntica: pensar em voz alta, por escrito, antes de escrever código — e dar a outras
pessoas a chance de discordar enquanto discordar ainda é barato.

O valor não está no documento final. Está no fato de que **escrever força o pensamento a ficar
concreto**. Ideia vaga sobrevive na cabeça; morre ao ser escrita, porque a escrita expõe o que
você ainda não pensou.

## Spec ou ADR?

| | ADR | Spec |
|---|---|---|
| Tamanho | Uma página | Várias seções |
| Foco | A **escolha** entre alternativas | O **desenho** de algo a construir |
| Momento | Quando decide | Antes de construir |
| Depois | Imutável | Vive até virar código, depois vira histórico |

Um spec grande costuma **gerar vários ADRs** — as decisões que ele toma no caminho. É um bom
sinal: significa que as escolhas ficaram explícitas em vez de enterradas em prosa.

## Estrutura

Uma subpasta por spec, porque documento grande costuma vir acompanhado:

```
specs/
└── nome-do-assunto/
    ├── spec.md          o documento principal
    ├── research.md      o que foi levantado (opcional)
    └── decisoes.md      escolhas tomadas durante (ou vira ADR)
```

Spec pequeno pode ser um arquivo solto — `nome-do-assunto.md`. Não crie pasta para um arquivo só.

## O que um spec bom tem

**Status e data no topo.** `proposta` / `aprovado` / `em execução` / `concluído` / `abandonado`.
Quem abre precisa saber na primeira linha se aquilo ainda vale.

**Terreno verificado, separado de suposição.** A seção mais valiosa costuma ser a que registra o
que foi *observado* no repositório — versões reais, o que existe, o que não existe — deixando
explícito o que é fato e o que é hipótese. Quando o spec mistura os dois, quem lê acredita na
hipótese.

**IDs estáveis nos requisitos.** `RQ-R-12`, `RF-T-03`. Assim teste e review podem citar a fonte, e
uma afirmação vira rastreável em vez de opinativa.

**Critérios de aceite verificáveis.** "A UI deve ficar boa" não serve. "Injetando um defeito que
só o lint pega, o pipeline reprova" serve — dá para provar.

**Lacunas sinalizadas.** O que falta e você não vai inventar. Um spec honesto sobre o que não sabe
é mais útil que um completo e falso.

**Um ponto de parada.** Spec termina em aprovação, não emenda em execução. Essa separação está no
`~/Dev/CLAUDE.md` como metodologia do workspace: plano ≠ execução, sempre com uma pausa entre os
dois.

## Exemplo real

O SPEC do frontend-MAS (`.claude/frontend-mas-SPEC.md`) é um exemplo completo: terreno
verificado, matriz de requisitos com IDs, decisões nomeadas de D1 a D6, ondas de implementação com
gate de saída, lacunas explícitas e ponto de parada.

Quando ele for concluído, o lugar natural dele é aqui — `specs/frontend-mas/`.
