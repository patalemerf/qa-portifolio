# Plano e Estratégia de Testes — Loja PPP

*Modelo adaptado com referência à ISO/IEC/IEEE 29119-3.*

## 1. Épico e Estimativa Geral de Esforço em Testes

### EP-01 — Realizar compras na Loja PPP

**Descrição:**

Como cliente, quero acessar a loja, consultar produtos, organizar meu carrinho e finalizar minhas compras, para adquirir os produtos disponíveis e utilizar os benefícios oferecidos pela loja.

**Objetivo dos testes:**

Avaliar os principais fluxos de compra da Loja PPP, verificando o funcionamento das funcionalidades, o cumprimento das regras de negócio e o comportamento da aplicação nas camadas Web e API.

A execução será orientada por riscos e prioridades, considerando o tempo disponível para o projeto. Portanto, nem todas as funcionalidades terão cobertura aprofundada.

**Estimativa geral de esforço:**

O esforço será estimado inicialmente por tamanho relativo (P: pequeno, M: médio, G: grande), considerando planejamento, desenho, execução manual, exploração e automação.

A estimativa poderá ser revisada conforme a exploração da aplicação e a identificação de necessidades adicionais.

## 2. User Stories e Estimativa de Esforço em Testes

As User Stories abaixo foram elaboradas a partir das funcionalidades e regras de negócio descritas na documentação da aplicação. São histórias propostas para organizar o planejamento de testes, não requisitos oficiais fornecidos pelo projeto.

| Código | Descrição | Prioridade | Esforço |
|---|---|---|---|
| US-01 | Como cliente, quero realizar login para acessar minha conta. | Alta | M |
| US-02 | Como visitante, quero realizar meu cadastro para poder comprar na loja. | Média | M |
| US-03 | Como cliente, quero consultar os produtos disponíveis para escolher o que desejo comprar. | Média | P |
| US-04 | Como cliente, quero adicionar, alterar e remover produtos do carrinho para organizar minha compra. | Alta | G |
| US-05 | Como cliente, quero finalizar minha compra para concluir o pedido. | Alta | G |
| US-06 | Como cliente, quero visualizar os valores de desconto e frete aplicados à minha compra. | Alta | M |
| US-07 | Como cliente, quero ter minha condição VIP atualizada ao atingir o valor acumulado de compras estabelecido pela loja. | Alta | M |

**Critério de priorização:**

- **Alta:** funcionalidade diretamente relacionada aos principais fluxos de compra ou a regras de negócio relevantes.
- **Média:** funcionalidade importante para a utilização da loja, mas que não será o foco principal das validações deste projeto.

A priorização considera a relevância funcional e os riscos associados. As histórias selecionadas para execução serão detalhadas nas próximas seções.

## 3. Condições de Teste e Camadas

Serão selecionadas condições de teste relacionadas às histórias de maior prioridade, considerando a viabilidade de execução e o tempo disponível.

### US-04 — Gerenciar produtos no carrinho

| ID | Condição | Resultado esperado | Camada |
|---|---|---|---|
| CT-01 | Adicionar produto com estoque disponível ao carrinho. | Produto adicionado corretamente. | Web |
| CT-02 | Tentar adicionar produto sem estoque disponível. | Operação rejeitada com resposta HTTP 422. | API |
| CT-03 | Tentar adicionar quantidade superior ao estoque disponível. | Operação rejeitada e quantidade não ultrapassa o estoque. | API |

### US-05 e US-06 — Finalizar compra e aplicar valores

| ID | Condição | Resultado esperado | Camada |
|---|---|---|---|
| CT-04 | Realizar checkout com pagamento em dinheiro para cliente não VIP. | Aplicação de 10% de desconto sobre o subtotal e frete de R$ 20,00. | API |
| CT-05 | Realizar checkout com cliente VIP. | Aplicação de frete grátis. | API |

### US-07 — Classificação VIP

| ID | Condição | Resultado esperado | Camada |
|---|---|---|---|
| CT-06 | Cliente não VIP realiza compra que atinge R$ 300,00 acumulados. | Cliente passa a ser VIP após a compra, mas ainda paga o frete nessa transação. | API |
| CT-07 | Cliente que já é VIP realiza nova compra. | Frete grátis aplicado. | API |

**Seleção para execução manual:**

Serão priorizados três casos de teste:

1. CT-04 — Validação dos cálculos de desconto e frete no checkout.
2. CT-06 — Validação da mudança de cliente não VIP para VIP ao atingir R$ 300,00.
3. CT-03 — Validação do limite de estoque na inclusão de produtos no carrinho.

As demais condições poderão ser exploradas ou utilizadas como apoio durante as validações, conforme a disponibilidade de tempo.

## 4. Missões de Teste Exploratório

Os testes exploratórios serão realizados por meio de sessões com objetivos definidos, permitindo investigar os fluxos da aplicação sem depender exclusivamente de casos de teste previamente documentados.

### Missão 1 — Exploração do carrinho de compras

**História relacionada:** US-04

**Objetivo:** explorar o comportamento do carrinho diante de diferentes operações e condições de estoque.

**Atividades:**
- Adicionar diferentes produtos ao carrinho.
- Alterar quantidades dos itens.
- Remover produtos.
- Tentar adicionar produtos sem estoque.
- Verificar o comportamento ao atingir ou ultrapassar a quantidade disponível.
- Observar possíveis inconsistências entre os dados apresentados na interface e os retornados pela API.

**Resultado esperado:** identificar inconsistências, falhas de validação ou comportamentos inesperados durante o gerenciamento do carrinho.

### Missão 2 — Exploração do checkout

**Histórias relacionadas:** US-05, US-06 e US-07

**Objetivo:** explorar o fluxo de finalização de compra e a aplicação das regras de negócio.

**Atividades:**
- Verificar os valores apresentados no resumo da compra.
- Alternar as formas de pagamento disponíveis.
- Observar a aplicação do desconto.
- Comparar o comportamento de clientes VIP e não VIP.
- Explorar situações próximas ao limite de classificação VIP.
- Verificar o comportamento do estoque após a finalização da compra.

**Resultado esperado:** identificar divergências nos cálculos, na aplicação das regras de negócio ou na atualização das informações da compra.

Os resultados das sessões serão registrados, incluindo funcionalidades exploradas, observações, evidências e possíveis defeitos identificados.

## 5. Testes Não Funcionais

Será realizado um teste de performance para avaliar o comportamento da API diante de uma carga controlada.

| Tipo | Teste | Resultado esperado |
|---|---|---|
| Performance | Executar requisições simultâneas ao endpoint GET /api/products utilizando k6. | API deve responder às requisições, apresentando tempos de resposta e taxa de falhas que possam ser analisados. |

**Ferramenta:** k6.

**Métricas observadas:**
- Tempo médio de resposta.
- Percentil 90 e 95 (p90 e p95).
- Taxa de falhas.
- Quantidade de requisições realizadas.

A carga e a duração do teste serão definidas antes da execução, considerando o ambiente local e as características da aplicação.

Como não existe uma meta formal de performance fornecida pelo projeto, os resultados serão analisados de forma exploratória, sem estabelecer limites de aprovação arbitrários.

## 6. Automação de Testes

Serão implementados três testes automatizados, contemplando as camadas Web, API e performance.

| ID | Condição | Resultado esperado | Camada |
|---|---|---|---|
| AT-01 | Realizar login com credenciais válidas e adicionar um produto ao carrinho. | Login realizado com sucesso e produto incluído no carrinho. | Web — Cypress |
| AT-02 | Tentar adicionar ao carrinho um produto sem estoque disponível. | API retorna HTTP 422 e apresenta a rejeição da operação. | API — Postman/Newman ou JavaScript |
| AT-03 | Executar requisições ao endpoint GET /api/products sob carga controlada. | Requisições executadas e métricas de performance coletadas para análise. | Performance — k6 |

A seleção considera a relevância dos fluxos, a possibilidade de repetição e a demonstração prática das ferramentas estudadas na mentoria.

## 7. Mapeamento dos Dados de Teste

A massa de dados inicial será fornecida pela própria aplicação.

| Dado | Tipo | Responsável | Status |
|---|---|---|---|
| Ana Silva — R$ 0,00 em compras | Cliente não VIP | Projeto | Disponível |
| Bruno Souza — R$ 280,00 em compras | Cliente não VIP | Projeto | Disponível |
| Carla Lima — R$ 450,00 em compras | Cliente VIP | Projeto | Disponível |
| Teclado Mecânico — estoque 10 | Produto com estoque disponível | Projeto | Disponível |
| Mouse Sem Fio — estoque 5 | Produto com estoque disponível | Projeto | Disponível |
| Monitor 24" Full HD — estoque 0 | Produto sem estoque | Projeto | Disponível |
| Dados adicionais para atingir o limite VIP | Massa complementar | QA | A preparar, se necessário |

**Restrição conhecida:**

A aplicação utiliza banco de dados em memória. Ao reiniciar o servidor, os dados retornam ao estado inicial.

Será necessário controlar a preparação dos dados e a ordem de execução dos testes para evitar interferências entre as validações.

## 8. Defeitos Conhecidos

Até o momento, não foram registrados defeitos confirmados na aplicação.

Os comportamentos identificados durante a exploração e execução dos testes serão documentados nesta seção, utilizando a seguinte estrutura:

| ID | Defeito | Camada |
|---|---|---|
| A preencher | A preencher após identificação e confirmação do defeito. | Web / API |

Os defeitos encontrados também terão relatórios individuais, contendo descrição, passos para reprodução, resultado esperado, resultado obtido, evidências e severidade, quando aplicável.

---

## Considerações finais

O planejamento foi elaborado considerando o escopo da Loja PPP, as regras de negócio disponíveis e o tempo destinado à execução do projeto.

A seleção de histórias e condições de teste prioriza os fluxos de compra, o controle de estoque e as regras financeiras, sem a pretensão de cobrir integralmente todas as funcionalidades.

A estratégia poderá ser ajustada conforme os resultados da exploração e a identificação de novos riscos ou comportamentos relevantes.