
describe('AT-01 - Login e adição de produto ao carrinho', () => {

  it('deve realizar login, adicionar produto e validar o carrinho', () => {

    // 1. Acessa a tela de login
    cy.visit('/login');

    // 2. Preenche as credenciais
    cy.get('#email').type('ana@email.com');
    cy.get('#password').type('123456');

    // 3. Realiza o login
    cy.get('#login-form').submit();

    // 4. Valida o login
    cy.location('pathname').should('eq', '/');

    cy.window()
      .its('localStorage')
      .invoke('getItem', 'ecommerce_token')
      .should('exist');

    cy.get('#nav').should('contain', 'Olá, Ana');

    // 5. Limpa o carrinho antes do teste
    cy.window().then((window) => {
      const token = window.localStorage.getItem('ecommerce_token');

      cy.request({
        method: 'DELETE',
        url: '/api/cart',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).its('status').should('eq', 200);
    });

    // 6. Valida se o carrinho está vazio
    cy.visit('/carrinho');

    cy.get('#empty').should('be.visible');

    // 7. Retorna à página inicial
    cy.visit('/');

    cy.location('pathname').should('eq', '/');

    cy.get('#nav').should('contain', 'Olá, Ana');

    // 8. Adiciona um Mouse Sem Fio ao carrinho
    cy.contains('article.product', 'Mouse Sem Fio')
      .within(() => {
        cy.get('input[name="quantity"]').clear().type('1');
        cy.contains('button', 'Adicionar ao carrinho').click();
      });

    // 9. Valida a mensagem de sucesso
    cy.get('#alert')
      .should('be.visible')
      .and('contain', 'Produto adicionado ao carrinho.')
      .and('contain', 'Itens no carrinho: 1');

    // 10. Aguarda a atualização do resumo do carrinho
    cy.intercept('GET', '/api/checkout/summary*').as('checkoutSummary');

    cy.visit('/carrinho');

    cy.wait('@checkoutSummary');

    // 11. Valida o produto e a quantidade no carrinho
    cy.get('#items')
      .should('contain', 'Mouse Sem Fio')
      .find('tr')
      .should('have.length', 1);

    cy.get('#items input.qty')
      .should('have.value', '1');

    // 12. Valida os valores do resumo
    cy.get('#summary')
      .should('not.be.empty')
      .invoke('text')
      .then((text) => {
        const summary = text.replace(/\s+/g, ' ').trim();

        expect(summary).to.contain('89,90');   // Subtotal
        expect(summary).to.contain('0,00');    // Desconto
        expect(summary).to.contain('20,00');   // Frete
        expect(summary).to.contain('109,90');  // Total
      });

  });

});