# Análise de Riscos — Loja PPP

## 1. Objetivo

Identificar e avaliar os principais riscos relacionados ao funcionamento da aplicação Loja PPP, considerando suas funcionalidades, regras de negócio e aspectos técnicos.

A análise tem como objetivo orientar o planejamento e a execução dos testes, permitindo priorizar os pontos que apresentam maior possibilidade de falha ou maior impacto para o usuário e para o negócio.

## 2. Critérios de avaliação

Os riscos serão avaliados considerando dois critérios:

**Probabilidade:** possibilidade de ocorrência de uma falha.

- Baixa
- Média
- Alta

**Impacto:** consequência que uma falha pode causar ao usuário ou ao funcionamento da aplicação.

- Baixo
- Médio
- Alto

A prioridade dos testes será definida considerando a combinação desses fatores.

## 3. Riscos identificados

| ID | Funcionalidade | Risco identificado | Probabilidade | Impacto | Prioridade |
|---|---|---|---|---|---|
| RSK-001 | Login | Falhas na autenticação ou geração de token podem permitir acesso indevido ou impedir o acesso de clientes legítimos. | Média | Alto | Alta |
| RSK-002 | Cadastro | Validações inadequadas podem permitir cadastros duplicados ou dados inválidos. | Média | Médio | Média |
| RSK-003 | Carrinho | Produtos sem estoque ou quantidades superiores ao estoque disponível podem ser adicionados ao carrinho. | Média | Alto | Alta |
| RSK-004 | Carrinho | Falhas na alteração ou remoção de itens podem gerar divergências entre o carrinho apresentado e os dados armazenados. | Média | Médio | Média |
| RSK-005 | Checkout | Erros no cálculo de subtotal, desconto, frete ou total podem gerar cobranças incorretas. | Média | Alto | Alta |
| RSK-006 | Checkout | A regra de classificação VIP pode ser aplicada incorretamente, concedendo ou deixando de conceder frete grátis. | Média | Alto | Alta |
| RSK-007 | Checkout | Falhas na validação ou atualização do estoque durante a compra podem permitir a finalização de pedidos sem disponibilidade. | Média | Alto | Alta |
| RSK-008 | API | Falhas na autenticação e autorização dos endpoints podem permitir acesso a funcionalidades protegidas sem credenciais válidas. | Média | Alto | Alta |
| RSK-009 | Integração | Diver