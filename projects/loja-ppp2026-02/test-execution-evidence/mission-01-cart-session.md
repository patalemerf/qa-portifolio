# Relatório de Sessão de Teste Exploratório — Missão 1

## 1. Identificação da Sessão

| Campo | Informação |
|---|---|
| Projeto | Loja PPP |
| Sessão | SE-01 |
| Missão | Exploração do carrinho de compras |
| História relacionada | US-04 — Gerenciar produtos no carrinho |
| Testador | Patrícia Figueredo
| Data | 25/11/2026 |
| Ambiente | Local — aplicação executada em localhost:3030 |
| Duração planejada | 45 minutos |
| Duração realizada | 45 minutos |
| Status | Concluída |

## 2. Test Charter

**Explore** o carrinho de compras da Loja PPP, utilizando diferentes produtos e quantidades, **para descobrir** falhas no gerenciamento dos itens, inconsistências na validação de estoque e divergências entre as informações apresentadas na interface e na API.

## 3. Objetivos da Sessão

- Investigar a inclusão de produtos no carrinho.
- Verificar a alteração das quantidades dos produtos.
- Investigar a remoção de itens.
- Verificar o comportamento para produtos sem estoque.
- Explorar os limites de quantidade conforme o estoque disponível.
- Comparar, quando aplicável, as informações da interface com as respostas da API.

## 4. Preparação e Dados de Teste

**Usuário utilizado:** Ana Silva

- E-mail: ana@email.com
- Classificação: Não VIP

**Produtos utilizados:**

| Produto | Preço | Estoque inicial |
|---|---:|---:|
| Mouse Sem Fio | R$ 89,90 | 5 |
| Monitor 24" Full HD | R$ 899,00 | 0 |
| Teclado Mecânico | R$ 250,00 | 10 |

**Pré-condições:**
- Aplicação em execução.
- Usuário autenticado.
- Dados de teste disponíveis.

## 5. Registro da Execução

| ID | Ação / Investigação | Resultado observado | Classificação |
|---|---|---|---|
| OBS-01 | Adicionar duas unidades do Mouse Sem Fio ao carrinho. | Produto adicionado e total apresentado de R$ 179,80. | Informação |
| OBS-02 | Alterar a quantidade do produto no carrinho. | Quantidade alterada e subtotal atualizado para R$ 179,80, correspondente a duas unidades. | Informação |
| OBS-03 | Remover o produto do carrinho. | Produto removido com sucesso. A interface apresentou a mensagem "Seu carrinho está vazio". | Informação |
| OBS-04 | Tentar adicionar o Monitor 24" Full HD, que possui estoque zero. | O botão de adicionar ao carrinho estava desabilitado na interface. | Informação |
| OBS-05 | Adicionar cinco unidades do Mouse Sem Fio, considerando o estoque disponível de cinco unidades. | A aplicação permitiu adicionar a quantidade correspondente ao estoque disponível. | Informação |
| OBS-06 | Tentar adicionar novamente o Mouse Sem Fio após atingir cinco unidades no carrinho. | A aplicação bloqueou a operação e apresentou a mensagem "Estoque insuficiente para Mouse Sem Fio. Disponível: 5.". | Informação |
| OBS-07 | Observar a disponibilidade do Mouse Sem Fio na tela de produtos após atingir o limite no carrinho. | A interface continuou exibindo "5 em estoque", sem indicar que as cinco unidades já estavam no carrinho e que não havia quantidade adicional disponível para inclusão. | Risco / Usabilidade |
| OBS-08 | Consultar GET /api/products no Swagger. | API retornou HTTP 200 e os estoques dos produtos: Monitor 0, Mouse 5 e Teclado 10. | Informação |

## 6. Defeitos Identificados

Até o momento, nenhum defeito funcional foi confirmado.

**Ponto de atenção — Comunicação da disponibilidade de estoque**

**Descrição:** após adicionar ao carrinho todas as cinco unidades disponíveis do Mouse Sem Fio, a tela de produtos continuou exibindo "5 em estoque". A informação não considera visualmente a quantidade já adicionada ao carrinho.

**Comportamento observado:** ao tentar adicionar mais uma unidade, a aplicação bloqueou a operação e exibiu uma mensagem de estoque insuficiente. Entretanto, antes da tentativa, a interface não informava claramente que toda a quantidade disponível já estava no carrinho.

**Resultado esperado sugerido:** a interface poderia indicar que o limite de estoque já foi atingido para aquele carrinho, evitando que o usuário tente adicionar uma quantidade indisponível.

**Classificação:** ponto de atenção de usabilidade, pendente de avaliação. Não registrar como defeito confirmado antes de concluir a investigação.

## 7. Dúvidas e Investigações Pendentes

- Verificar se a quantidade disponível apresentada na tela de produtos deveria considerar os itens que já estão no carrinho.
- Comparar a quantidade de produtos no carrinho com os dados retornados pelo endpoint GET /api/cart.
- Verificar se a API também impede a inclusão de quantidade superior ao estoque disponível.
- Investigar se a interface apresenta algum outro indicador visual quando o limite de estoque é atingido.

## 8. Evidências

| ID | Descrição | Arquivo |
|---|---|---|
| EV-01 | Carrinho com duas unidades do Mouse Sem Fio e subtotal de R$ 179,80. | ![Carrinho com duas unidades](images/EV-01-cart-quantity.png) |
| EV-02 | Carrinho vazio após remoção do produto. | ![Carrinho vazio](images/EV-02-cart-empty.png) |
| EV-03 | Produto Monitor 24" Full HD sem estoque e botão desabilitado. | ![Produto sem estoque](images/EV-03-product-out-of-stock.png)|
| EV-04 | Mensagem de estoque insuficiente após tentativa de adicionar quantidade superior à disponível. | ![Mensagem de estoque insuficiente](images/EV-04-stock-error.png) |
| EV-05 | Resposta do endpoint GET /api/products com os estoques dos produtos. |![Resposta GET products](images/EV-05-products-api.png)|
| EV-06 | Resposta do endpoint GET /api/cart com os produtos no carrinho. |![Resposta GET cart](images/EV-06-cart-api.png)|

## 9. Resultado da Sessão

**Resumo:**

Foram exploradas as operações de inclusão, alteração e remoção de produtos no carrinho, além das validações relacionadas à disponibilidade e ao limite de estoque.

A aplicação permitiu adicionar produtos e alterar quantidades, realizou a remoção corretamente e impediu a inclusão de produtos sem estoque ou em quantidade superior à disponível.

Foi observado um possível problema de usabilidade na apresentação do estoque: a quantidade exibida na tela de produtos não considera visualmente as unidades já adicionadas ao carrinho.

**Cobertura da missão:**
- [x] Inclusão de produtos.
- [x] Alteração de quantidades.
- [x] Remoção de produtos.
- [x] Tentativa de inclusão de produto sem estoque.
- [x] Validação de limite de estoque.
- [X] Comparação entre interface e API do carrinho.

**Situação da sessão:**
- [X] Concluída.
- [ ] Parcialmente concluída.
- [ ] Interrompida.

**Conclusão:**

Os principais fluxos de gerenciamento do carrinho foram explorados. As validações de estoque apresentaram comportamento funcional esperado nos cenários executados, mas foi identificada uma oportunidade de melhoria na comunicação visual da disponibilidade dos produtos.

A sessão permanecerá aberta até a investigação da consistência entre os dados do carrinho apresentados na interface e os retornados pela API.