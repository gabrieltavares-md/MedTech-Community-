# docs/ — Documentação de engenharia do medtech-community

Este diretório guarda **o raciocínio por trás do código**: por que as coisas são como são, o que
foi decidido, o que está planejado e o que ficou pendente.

O código responde *o quê* e *como*. Nenhum arquivo `.tsx` responde *por quê* — e é justamente o
porquê que se perde primeiro. Esta pasta existe para isso.

---

## Como isso funciona no mercado (e o que vale para você)

Antes da estrutura, vale entender o que times de software realmente fazem, porque muita coisa que
se vende como "metodologia ágil" não se aplica a quem trabalha sozinho.

### Ágil ≠ documentação

**Scrum, Kanban, sprints, story points, daily standup** são ferramentas de **coordenação entre
pessoas**. Sprint existe para um time de seis pessoas combinar o que entra nas próximas duas
semanas e para quem está de fora ter previsibilidade. Retrospectiva existe para o time falar de
problemas de processo.

Você trabalha sozinho, com agentes. Adotar cerimônia de time aqui seria teatro: o custo do rito
sem a função que o justifica. O que **se aplica** é a parte que sobrevive a qualquer metodologia —
registrar decisão e escrever o plano antes de executar.

### O que os times fazem que realmente vale

| Prática | O que é | Origem / referência |
|---|---|---|
| **ADR** | Um arquivo curto por decisão arquitetural, imutável, com status | Michael Nygard (2011); hoje padrão de mercado, ver [adr.github.io](https://adr.github.io) |
| **RFC / design doc** | Documento longo escrito *antes* de construir algo grande | Prática de IETF adotada por Google, Rust, Oxide e outros |
| **Changelog** | Registro cronológico do que mudou | [keepachangelog.com](https://keepachangelog.com) |
| **Roadmap** | O que se pretende fazer, em ordem de prioridade | Universal, formatos variam |

### O que quase ninguém faz bem — e você não deveria tentar

Um **"documento de arquitetura" único e vivo**, descrevendo o sistema inteiro. Desatualiza em
semanas e vira mentira documentada, que é pior que ausência de documentação: alguém confia nela.

A diferença é sutil e importante: **registro datado envelhece bem, descrição geral envelhece
mal**. Um ADR de março diz "em março, decidimos X porque Y" — continua verdadeiro para sempre,
mesmo depois de X ser substituído. Já "o sistema usa X" vira falso no dia em que X sai.

### O que muda por causa dos agentes

No mercado, documentação boa é a que um humano acha rápido. Aqui, **os agentes também leem** — e
isso muda três coisas:

1. **IDs estáveis e citáveis.** Quando uma decisão tem ID (`ADR-0003`, `D5`, `RQ-R-61`), o agente
   cita a fonte no relatório e você consegue conferir. Sem ID, tudo vira "o documento diz".
2. **Um arquivo por assunto.** Agente carrega o arquivo inteiro no contexto. Monolito de 2000
   linhas para consultar uma decisão é desperdício.
3. **Status na primeira linha.** O agente precisa saber em segundos se aquilo ainda vale ou foi
   substituído.

---

## A estrutura

```
docs/
├── README.md          ← você está aqui
├── decisoes/          ADRs — decisões arquiteturais, uma por arquivo, imutáveis
├── specs/             Documentos longos escritos antes de construir (RFC/design doc)
├── ciclos/            Blocos de trabalho datados — o análogo honesto de "sprint"
├── auditorias/        Diagnósticos pontuais do estado do sistema
├── pendencias.md      O que está em aberto agora (arquivo vivo, sempre atualizado)
├── roadmap.md         O que se pretende fazer, em ordem
└── diario.md          Log cronológico do que aconteceu
```

Nomes em minúsculas, acompanhando a convenção do resto do repositório (`app/`, `components/`,
`lib/`).

Cada subpasta tem seu próprio README explicando o formato e quando usar. Comece por
[decisoes/](decisoes/) — é a peça que dá retorno mais rápido.

### Como escolher onde escrever

| Situação | Vai para |
|---|---|
| Escolhi entre duas alternativas técnicas e isso afeta o futuro | `decisoes/` (ADR) |
| Preciso pensar antes de construir algo grande | `specs/` |
| Vou trabalhar num bloco de coisas nas próximas semanas | `ciclos/` |
| Levantei o estado atual de algo (qualidade, a11y, arquitetura) | `auditorias/` |
| Sei que algo está faltando mas não vou resolver agora | `pendencias.md` |
| Quero lembrar o que fiz e quando | `diario.md` |
| Quero registrar a intenção de médio prazo | `roadmap.md` |

**Na dúvida entre ADR e spec:** se cabe em uma página e o essencial é a *escolha*, é ADR. Se
precisa de várias seções e o essencial é o *desenho*, é spec. Um spec grande costuma gerar vários
ADRs.

---

## As três regras que fazem isso funcionar

**1. Decisão registrada é imutável.** Mudou de ideia? Escreva um novo ADR que substitui o antigo
e marque o antigo como `superseded`. Nunca edite a decisão original para "corrigir" — o
raciocínio antigo é justamente o que explica por que o código ficou daquele jeito por dois anos.

**2. Datar tudo e usar data absoluta.** "Semana passada" é inútil daqui a um ano. Sempre
`2026-08-01`.

**3. Registrar o *porquê*, não só o *quê*.** "Escolhemos Vitest" não vale nada — isso o
`package.json` já diz. O que vale é "escolhemos Vitest porque a doc do Next 14 o documenta
oficialmente, e Jest exigiria configuração extra para RSC". O porquê é o que você não consegue
recuperar depois.

---

## Por onde começar a usar

Não tente preencher tudo de uma vez — estrutura vazia é normal no início e não é problema.

1. **Leia `decisoes/README.md`** e escreva um ADR para uma decisão que você já tomou. Há um
   exemplo real pronto lá para servir de modelo.
2. **Anote em `pendencias.md`** as três coisas que hoje estão te incomodando no projeto.
3. **Use `diario.md`** por algumas semanas — é o de menor esforço e o que mais rapidamente mostra
   utilidade.
4. `specs/`, `ciclos/` e `roadmap.md` entram quando houver necessidade real. Antes disso, seriam
   cerimônia.

O sinal de que está funcionando não é a pasta cheia — é você abrir um arquivo daqui para responder
uma pergunta em vez de tentar lembrar.
