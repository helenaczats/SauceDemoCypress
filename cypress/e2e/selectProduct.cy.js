describe('Selecionar Produtos', () => {
  // atributos
  const massa = require('../fixtures/massa')    //importa a massa de dados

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
    //verifica o texto do botão "Back to Products"
    cy.get('[data-test="back-to-products"]')
        .should('have.text', 'Back to products')

    //verifica título do Produto
    cy.get('div.inventory_details_name.large_size').should('have.text', 'Sauce Labs Backpack')

    //verifica preço do Produto
    cy.get('div.inventory_details_price').should('have.text', '$29.99')

    //clica no botão Adicionar no Carrinho
    cy.get('#add-to-cart').click()

    //verifica se no carrinho exibe o número 1
    cy.get('a.shopping_cart_link')
    .should('have.text', '1')

    //clica para ir para o carrinho (notar que este elemento une click e should)
    .click()

    //verifica o título da seção
    cy.get('span.title').should('have.text', 'Your Cart')

    //verifica o título do produto
    cy.get('div.inventory_item_name').should('have.text', 'Sauce Labs Backpack')

    //verifica o preço do produto
    cy.get('div.inventory_item_price').should('have.text', '$29.99')

    //verifica a quantidade de itens no carrinho
    cy.get('div.cart_quantity').should('have.text', '1')
  })   //termina o it
  
  massa.array.forEach(({username, productName, productPrice}) => {
    it(`Selecionar ${productName} - Usuario: ${username}`, () => {
      
      //PÁGINA 1
      //verifica se o título da página é Swag Labs
      cy.title() 
          .should('eq', 'Swag Labs')

      // realizar Login
      cy.get('input[data-test="username"]').type(username)       //seletor data test
      cy.get('#password').type('secret_sauce')                          //seletor id
      cy.get('input[name="login-button"]').click()                      //seletor name

      //PÁGINA 2
      // carregar página interna
      //verifica se o título da página é Products
      cy.get('span.title').should('have.text', 'Products')             //seletor CSS (eme spaços por .)
      //verifica e clica Imagem do Produto Mochila
      cy.get(`img[alt="${productName}"]`).click()
      
      //PÁGINA 3
      // carregar página de item de inventário
      //verifica o texto do botão "Back to Products"
      cy.get('[data-test="back-to-products"]')
          .should('have.text', 'Back to products')

      //verifica título do Produto
      cy.get('div.inventory_details_name.large_size').should('have.text', productName)

      //verifica preço do Produto
      cy.get('div.inventory_details_price').should('have.text', productPrice)

      //clica no botão Adicionar no Carrinho
      cy.get('#add-to-cart').click()

      //verifica se no carrinho exibe o número 1
      cy.get('a.shopping_cart_link')
      .should('have.text', '1')

      //clica para ir para o carrinho (notar que este elemento une click e should)
      .click()

      //verifica o título da seção
      cy.get('span.title').should('have.text', 'Your Cart')

      //verifica o título do produto
      cy.get('div.inventory_item_name').should('have.text', productName)

      //verifica o preço do produto
      cy.get('div.inventory_item_price').should('have.text', productPrice)

      //verifica a quantidade de itens no carrinho
      cy.get('div.cart_quantity').should('have.text', '1')
      
    })   //termina o it
  })     //termina massa forEach
    /*.         /* p/comentar um bloco inteiro
    afterEach(() => {
      cy.get('#remove-sauce-labs-backpack').click()  //remover produto do carrinho 

      cy.get('#react-burger-menu-btn')
      .should('be.visible')
      .click()          //clica menu burguer                                      

      cy.get('#logout_sidebar_link', {timeout: 10000})  //(10.000 miliseg)
      .should('be.visible')                            //espera até que o elemento desejado seja visível
      //.should('not.be.disabled')                       //outra opção de espera
      .click()                                        //clica na opção logout 

      cy.get('#login-button').should('be.visible')   //verificar se está novamente na tela de login   

    })   //termina afterEach
  */ 


})    //termina describe(suite de testes)