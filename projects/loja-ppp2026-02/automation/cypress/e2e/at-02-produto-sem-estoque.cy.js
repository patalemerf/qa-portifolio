
describe('AT-02 - API: tentativa de adicionar produto sem estoque', () => {

  it('deve retornar HTTP 422 ao tentar adicionar produto indisponível', () => {

    // 1. Realiza login pela API
    cy.request({
      method: 'POST',
      url: '/api/auth/login',
      body: {
        email: 'ana@email.com',
        password: '123456'
      }
    }).then((loginResponse) => {

      expect(loginResponse.status).to.eq(200);

      const token = loginResponse.body.token;

      // 2. Consulta os produtos disponíveis
      cy.request({
        method: 'GET',
        url: '/api/products'
      }).then((productsResponse) => {

        expect(productsResponse.status).to.eq(200);

        // 3. Localiza o Monitor 24" Full HD
        const monitor = productsResponse.body.products.find(
          (product) => product.name === 'Monitor 24" Full HD'
        );

        expect(monitor, 'Produto encontrado').to.exist;
        expect(monitor.stock).to.eq(0);

        // 4. Tenta adicionar uma unidade ao carrinho
        cy.request({
          method: 'POST',
          url: '/api/cart/items',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: {
            productId: monitor.id,
            quantity: 1
          },
          failOnStatusCode: false
        }).then((cartResponse) => {

          // 5. Valida o retorno da API
          expect(cartResponse.status).to.eq(422);

          const responseBody = JSON.stringify(cartResponse.body);

          expect(responseBody.toLowerCase()).to.contain('estoque');

        });

      });

    });

  });

});