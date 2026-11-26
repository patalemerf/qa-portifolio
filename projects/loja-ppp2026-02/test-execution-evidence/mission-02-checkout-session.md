# Missão 2 — Exploração do Checkout

## 1. Identificação da sessão

- **Aplicação:** Loja PPP
- **Tipo de teste:** Teste exploratório
- **Funcionalidade:** Checkout, descontos, frete e classificação VIP
- **Status:** Concluída
- **Resultado:** Nenhum defeito confirmado nos cenários executados.

## 2. Charter da sessão

Explorar o processo de checkout utilizando diferentes formas de pagamento e perfis de clientes, buscando identificar falhas nos cálculos de compra, aplicação de descontos, cobrança de frete, classificação VIP e atualização de estoque.

## 3. Objetivos

- Validar os cálculos de subtotal, desconto, frete e total.
- Verificar a aplicação do desconto de 10% para pagamento em dinheiro.
- Validar o frete para clientes VIP e não VIP.
- Verificar a mudança de categoria quando o cliente atinge R$ 300,00 em compras acumuladas.
- Confirmar que o benefício VIP é aplicado nas compras seguintes.
- Verificar a atualização do estoque após a finalização da compra.

## 4. Dados utilizados

| Cliente | Perfil inicial | Histórico de compras |
|---|---|---:|
| Ana Silva | Não VIP | R$ 0,00 |
| Carla Lima | VIP | R$ 450,00 |
| Bruno Souza | Não VIP | R$ 280,00 |

Produtos utilizados:
- Mouse Sem Fio — R$ 89,90.
- Teclado Mecânico — R$ 250,00.

## 5. Observações da execução

### OBS-01 — Checkout de Ana com cartão

- Subtotal: R$ 89,90.
- Desconto: R$ 0,00.
- Frete: R$ 20,00.
- Total: R$ 109,90.

**Resultado:** Cálculo correto para cliente não VIP.

### OBS-02 — Checkout de Ana com dinheiro

- Subtotal: R$ 89,90.
- Desconto: R$ 8,99.
- Frete: R$ 20,00.
- Total: R$ 100,91.

**Resultado:** Desconto de 10% aplicado corretamente sobre o subtotal.

### OBS-03 — Formas de pagamento

Foram identificadas duas opções:
- Cartão de crédito.
- Dinheiro, com desconto de 10%.

**Resultado:** Opções apresentadas corretamente na interface.

### OBS-04 — Checkout de Carla com cartão

Cliente VIP, com carrinho contendo um Mouse Sem Fio e dois Teclados Mecânicos.

- Subtotal: R$ 589,90.
- Desconto: R$ 0,00.
- Frete: Grátis.
- Total: R$ 589,90.

**Resultado:** Frete grátis aplicado corretamente para cliente VIP.

### OBS-05 — Checkout de Carla com dinheiro

- Subtotal: R$ 589,90.
- Desconto: R$ 58,99.
- Frete: Grátis.
- Total: R$ 530,91.

**Resultado:** Desconto de 10% aplicado corretamente, sem alteração no benefício de frete grátis.

### OBS-06 — Estoque antes da compra de Carla

Consulta realizada pelo endpoint `GET /api/products`.

- Mouse Sem Fio: 5 unidades.
- Teclado Mecânico: 10 unidades.
- Monitor: 0 unidades.

### OBS-07 — Finalização da compra de Carla

Compra finalizada com sucesso utilizando pagamento em dinheiro.

- Mouse Sem Fio: 1 unidade.
- Teclado Mecânico: 2 unidades.
- Subtotal: R$ 589,90.
- Desconto: R$ 58,99.
- Frete: Grátis.
- Total pago: R$ 530,91.

### OBS-08 — Estoque após a compra de Carla

Nova consulta ao endpoint `GET /api/products`.

- Mouse Sem Fio: 4 unidades.
- Teclado Mecânico: 8 unidades.
- Monitor: 0 unidades.

**Resultado:** Estoque decrementado corretamente conforme as quantidades compradas.

### OBS-09 — Checkout de Bruno antes de atingir VIP

Bruno iniciou a sessão como cliente não VIP, com R$ 280,00 acumulados em compras.

Carrinho contendo um Mouse Sem Fio e dois Teclados Mecânicos.

- Subtotal: R$ 589,90.
- Desconto em dinheiro: R$ 58,99.
- Frete: R$ 20,00.
- Total: R$ 550,91.

A interface informava que faltavam R$ 20,00 em compras para atingir a categoria VIP.

**Resultado:** Mesmo com a compra ultrapassando o limite de R$ 300,00, o frete de R$ 20,00 foi mantido no checkout.

### OBS-10 — Mudança de categoria de Bruno

Após finalizar a compra, Bruno passou a ser identificado como cliente VIP na interface.

**Resultado:** Mudança de categoria apresentada corretamente após a compra que ultrapassou o limite.

### OBS-11 — Próxima compra de Bruno como VIP

Em uma nova compra, Bruno adicionou um Teclado Mecânico.

- Subtotal: R$ 250,00.
- Desconto: R$ 0,00.
- Frete: Grátis.
- Total: R$ 250,00.

A interface identificou Bruno como VIP e informou que ele possui frete grátis em todas as compras.

**Resultado:** Benefício VIP aplicado corretamente na compra seguinte.

## 6. Defeitos identificados

Nenhum defeito confirmado durante os cenários explorados.

## 7. Evidências

| Evidência | Descrição |
|---|---|
| EV-01 | Checkout de Ana com cartão |
| EV-02 | Checkout de Ana com dinheiro |
| EV-03 | Checkout de Carla com cartão |
| EV-04 | Checkout de Carla com dinheiro |
| EV-05 | Estoque antes da compra de Carla |
| EV-06 | Confirmação da compra de Carla |
| EV-07 | Estoque após a compra de Carla |
| EV-08 | Checkout de Bruno antes de atingir VIP |
| EV-09 | Bruno identificado como VIP e próxima compra com frete grátis |

## 8. Resultado da sessão

**Sessão concluída.**

Os cenários explorados apresentaram comportamento compatível com as regras de negócio definidas para o checkout.

Foram validados:
- Cálculo de subtotal e total.
- Desconto de 10% para pagamento em dinheiro.
- Cobrança de frete para clientes não VIP.
- Frete grátis para clientes VIP.
- Mudança de categoria ao atingir o limite de R$ 300,00.
- Aplicação do benefício VIP somente nas compras seguintes.
- Atualização do estoque após a compra de Carla.

Não foram identificados defeitos nos cenários executados.

**Conclusão:** O fluxo de checkout apresentou comportamento esperado durante esta sessão exploratória. A validação ficou restrita aos perfis, produtos e condições utilizados, não representando cobertura completa de todas as possibilidades da aplicação.