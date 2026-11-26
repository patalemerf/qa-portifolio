# Plano e Estratégia de Testes Adaptada

Baseado na ISO/IEC/IEEE 29119-3.

## 1. Épico e Estimativa Geral de Esforço em Testes

**Épico EP-01 — Realizar compras na Loja PPP**

Validar os principais fluxos de compra da aplicação, considerando as regras de negócio relacionadas ao gerenciamento do carrinho, cálculo de valores, aplicação de descontos, frete, classificação de clientes VIP e controle de estoque.

A estratégia prioriza os fluxos de maior risco para o negócio e para a experiência do usuário, considerando o tempo disponível para execução.

**Estimativa geral:** esforço reduzido, com foco em sessões exploratórias direcionadas e automação de cenários selecionados.

## 2. User Stories e Estimativa de Esforço em Testes

| ID | User Story | Prioridade | Esforço estimado |
|---|---|---|---|
| US-01 | Realizar login na aplicação | Alta | Baixo |
| US-02 | Realizar cadastro de usuário | Média | Baixo |
| US-03 | Consultar produtos disponíveis | Média | Baixo |
| US-04 | Gerenciar produtos no carrinho | Alta | Médio |
| US-05 | Finalizar uma compra | Alta | Médio |
| US-06 | Aplicar desconto e calcular frete conforme regras de negócio | Alta | Médio |
| US-07 | Atualizar classificação do cliente para VIP ao atingir R$ 300,00 em compras | Alta | Médio |

As prioridades foram definidas considerando o impacto das funcionalidades no fluxo de compra e as regras de negócio envolvidas.

## 3. Condições de Teste e Camadas de Teste

As condições de teste foram definidas a partir das funcionalidades e regras de negócio identificadas na documentação da aplicação.

| ID | Condição de teste | User Story relacionada | Camada |
|---|---|---|---|
| CT-01 | Validar autenticação de usuário com credenciais válidas e inválidas | US-01 | API / Web |
| CT-02 | Validar cadastro de usuário e tratamento de dados inválidos ou duplicados | US-02 | API / Web |
| CT-03 | Validar consulta e disponibilidade dos produtos | US-03 | API / Web |
| CT-04 | Validar inclusão, alteração e remoção de produtos no carrinho | US-04 | API / Web |
| CT-05 | Validar os limites de quantidade conforme o estoque disponível | US-04 | API / Web |
| CT-06 | Validar o cálculo dos valores e a finalização da compra | US-05 / US-06 | API / Web |
| CT-07 | Validar desconto para pagamento em dinheiro e cálculo do frete | US-06 | API / Web |
| CT-08 | Validar a classificação VIP e a aplicação do benefício de frete grátis | US-07 | API / Web |
| CT-09 | Validar a atualização do estoque após a finalização da compra | US-05 | API |

As condições serão utilizadas como referência durante as sessões exploratórias e na seleção de cenários para automação. Não haverá execução individual de todos os itens como casos de teste formais.

## 4. Estratégia de Teste Exploratório

A execução manual será realizada exclusivamente por meio de sessões de teste exploratório, com objetivos e funcionalidades definidos previamente.

Essa abordagem permite investigar os fluxos da aplicação, adaptar os testes conforme os resultados observados e identificar comportamentos inesperados sem depender exclusivamente de casos de teste previamente documentados.

As sessões serão priorizadas conforme os riscos e o tempo disponível.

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

### Registro das sessões

Os resultados das sessões exploratórias serão registrados considerando:
- Funcionalidades e fluxos explorados.
- Dados utilizados.
- Comportamentos observados.
- Evidências coletadas, como capturas de tela e respostas da API.
- Possíveis defeitos identificados.

A execução será limitada ao escopo priorizado, sem a obrigatoriedade de explorar todas as combinações possíveis.

## 5. Testes Não Funcionais

Será realizada uma avaliação exploratória de desempenho utilizando **k6**, com foco no endpoint de consulta de produtos:

`GET /api/products`

**Objetivo:** observar o comportamento da API sob diferentes níveis de carga.

**Métricas observadas:**
- Tempo médio de resposta.
- Percentil 90 (p90) e percentil 95 (p95).
- Taxa de requisições com erro.
- Comportamento da aplicação durante a execução.

Como não existem requisitos formais de desempenho ou limites de aceitação definidos, os resultados serão utilizados como referência para análise, sem classificar automaticamente os tempos observados como aprovados ou reprovados.

## 6. Estratégia de Automação

A automação será direcionada a cenários selecionados a partir das regras de negócio e dos riscos identificados, complementando a exploração manual.

| ID | Cenário | Ferramenta | Camada |
|---|---|---|---|
| AT-01 | Validar login e inclusão de produto no carrinho | Cypress | Web |
| AT-02 | Validar tentativa de inclusão de produto sem estoque e retorno HTTP 422 | A definir | API |
| AT-03 | Avaliar desempenho do endpoint de consulta de produtos | k6 | Performance |

A seleção dos cenários poderá ser ajustada conforme os resultados encontrados durante a exploração.

## 7. Dados de Teste

Serão utilizados inicialmente os dados disponibilizados pela aplicação:

**Usuários:**

| Usuário | E-mail | Senha | Total em compras | Classificação |
|---|---|---|---|---|
| Ana Silva | ana@email.com | 123456 | R$ 0,00 | Não VIP |
| Bruno Souza | bruno@email.com | 123456 | R$ 280,00 | Não VIP |
| Carla Lima | carla@email.com | 123456 | R$ 450,00 | VIP |

**Produtos:**

| Produto | Preço | Estoque inicial |
|---|---:|---:|
| Teclado Mecânico | R$ 250,00 | 10 |
| Mouse Sem Fio | R$ 89,90 | 5 |
| Monitor 24" Full HD | R$ 899,00 | 0 |

Dados adicionais poderão ser criados conforme a necessidade das sessões exploratórias.

**Observação:** a aplicação utiliza banco de dados em memória, portanto os dados são reinicializados quando o servidor é reiniciado.

## 8. Defeitos Conhecidos

Até o momento, nenhum defeito foi confirmado.

Possíveis problemas identificados durante as sessões exploratórias serão registrados individualmente, com descrição, passos para reprodução, resultado esperado, resultado obtido e evidências disponíveis.