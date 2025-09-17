describe('Selecionar Produtos', () => {
  // atributos

  beforeEach(() => {
    cy.visit('/')                 //abre o browser na url informada em cypress.config.js
  })   //termina before

  it('Selecionar Sauce Labs Backpack', () => {
    
    //PÁGINA 1
    //verifica se o título da página é Swag Labs
    cy.title() 
        .should('eq', 'Swag Labs')

    // realizar Login
    cy.get('input[data-test="username"]').type('standard_user')       //seletor data test
    cy.get('#password').type('secret_sauce')                          //seletor id
    cy.get('input[name="login-button"]').click()                      //seletor name

    //PÁGINA 2
    // carregar página interna
    //verifica se o título da página é Products
    cy.get('span.title').should('have.text', 'Products')             //seletor CSS (eme spaços por .)
    //verifica e clica Imagem do Produto Mochila
    cy.get('img[alt="Sauce Labs Backpack"]').click()
    
    //PÁGINA 3
    // carregar página de item de inventário
    //verifica se o título da página é Back to Products
    cy.xpath('/html/body/div/div/div/div[1]/div[2]/div/button')
        .should('have.text', 'Back to products')                   //seletor XPATH(precisa instalar biblioteca Xpath)

    //verifica título do Produto
    cy.get('div.inventory_details_name.large_size').should('have.text', 'Sauce Labs Backpack')

    //verifica preço do Produto
    cy.get('div.inventory_details_price').should('have.text', '$29.99')

    //clica no botão Adicionar no Carrinho
    cy.get('#add-to-cart').click()

    //verifica se no carrinho exibe o número 1
    cy.get('a.shopping_cart_link').should('have.text', '1')

    
  })


})    //termina describe(suite de testes)