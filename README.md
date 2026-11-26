# Loja PPP — Projeto de QA e Automação de Testes

## 1. Sobre o projeto

Projeto prático de Quality Assurance desenvolvido durante a Mentoria de Testes 2.0, utilizando uma aplicação de e-commerce para exercitar atividades de planejamento, análise de riscos, testes exploratórios, automação e testes de performance.

O objetivo é avaliar aspectos funcionais e técnicos da aplicação, identificar possíveis problemas e demonstrar diferentes abordagens de teste ao longo do ciclo de qualidade.

## 2. Aplicação testada

A Loja PPP é uma aplicação de e-commerce com interface web e API REST.

Principais funcionalidades:

- Cadastro e autenticação de usuários.
- Consulta de produtos e disponibilidade de estoque.
- Adição, atualização e remoção de itens do carrinho.
- Cálculo de subtotal, descontos e frete.
- Finalização de compras.
- Regras de negócio relacionadas à classificação de clientes VIP.

## 3. Estratégia e escopo de testes

O trabalho foi organizado considerando diferentes abordagens de qualidade:

- **Testes exploratórios:** investigação das funcionalidades, regras de negócio e comportamento da aplicação.
- **Testes de API:** validação de respostas HTTP, dados retornados e regras de negócio.
- **Testes automatizados:** execução de cenários de interface web e API.
- **Testes de performance:** avaliação do tempo de resposta e estabilidade de um endpoint.

A estratégia e o escopo estão documentados em `docs/test-plan-strategy.md`.

## 4. Testes realizados

### 4.1 Testes exploratórios

**Missão 01 — Carrinho de compras**

Investigação das operações do carrinho e do comportamento relacionado ao estoque.

Principais verificações:
- Adição de produtos e atualização de quantidades.
- Remoção de itens.
- Comportamento para produtos sem estoque.
- Limite de quantidade disponível.
- Comparação das informações apresentadas na interface com as respostas da API.

Resultado: não foi identificado defeito funcional confirmado durante a missão. Foi registrada uma observação de usabilidade relacionada à apresentação do estoque na listagem de produtos.

As evidências e observações estão em `test-execution-evidence/mission-01-cart-session.md`.

### 4.2 Testes automatizados

**AT-01 — Login e adição de produto ao carrinho**

Ferramenta: Cypress.

Valida:
- Autenticação do usuário.
- Armazenamento do token.
- Limpeza inicial do carrinho.
- Adição de produto.
- Quantidade de itens e valores apresentados no carrinho.

Resultado: aprovado.

**AT-02 — Tentativa de adicionar produto sem estoque**

Ferramenta: Cypress.

Valida:
- Autenticação via API.
- Consulta de produtos.
- Identificação de produto indisponível.
- Retorno HTTP 422 ao tentar adicionar produto sem estoque.

Resultado: aprovado.

### 4.3 Teste de performance

**AT-03 — Consulta de produtos**

Ferramenta: k6.

Endpoint: `GET /api/products`

Configuração:
- Duração: 40 segundos.
- Carga máxima: 5 usuários virtuais.
- Validação de status HTTP e conteúdo da resposta.

Resultados:
- 90 requisições executadas.
- 0% de requisições com falha.
- 100% dos checks aprovados.
- Tempo médio de resposta: 9,97 ms.
- Percentil 95 (P95): 26,92 ms.

Resultado: aprovado nos thresholds definidos para o cenário.

## 5. Ferramentas e tecnologias

- **Cypress:** automação de testes web e API.
- **k6:** testes de performance.
- **Swagger:** consulta à documentação da API.
- **Git e GitHub:** versionamento e organização do projeto.
- **Node.js:** ambiente de execução da aplicação.

## 6. Estrutura do projeto

```text
loja-ppp2026-02/
├── README.md
├── docs/
│   └── test-plan-strategy.md
├── test-execution-evidence/
│   └── mission-01-cart-session.md
└── automation/
    ├── cypress.config.js
    ├── package.json
    ├── cypress/
    │   └── e2e/
    │       ├── at-01-login-add-product.cy.js
    │       └── at-02-produto-sem-estoque.cy.js
    └── performance/
        └── at-03-produtos.js
```

## 7. Como executar os testes

### Pré-requisitos

- Node.js instalado.
- Cypress instalado pelas dependências do projeto.
- k6 instalado.
- Aplicação Loja PPP em execução na porta 3030.

### Executar os testes Cypress

Na pasta `automation`, instale as dependências:

```bash
npm install
```

Execute todos os testes:

```bash
npx cypress run
```

Para executar um cenário específico:

```bash
npx cypress run --spec "cypress/e2e/at-01-login-add-product.cy.js"
```

### Executar o teste de performance

Na pasta `automation`:

```bash
k6 run .\performance\at-03-produtos.js
```

## 8. Considerações finais

O projeto permitiu aplicar diferentes práticas de Quality Assurance em uma aplicação de e-commerce, desde a análise inicial de riscos e exploração manual até a automação de cenários e avaliação de performance.

Os resultados apresentados representam as execuções realizadas no ambiente e nas condições descritas, não constituindo garantia de ausência de defeitos ou de desempenho em cargas superiores.

---

**Projeto desenvolvido como parte da Mentoria de Testes 2.0.**
