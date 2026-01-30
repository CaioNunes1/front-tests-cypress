describe("Carrinho de Compras",() => {
    it('Adicionar produto ao carrinho', () => {
        //arrange
        cy.visit('https://www.saucedemo.com/');
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");
        cy.get('[data-test="login-button"]').click();
        cy.url().should("eq","https://www.saucedemo.com/inventory.html")
        //act
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        
        //assert
        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and("have.text","1");
        
        cy.get('[data-test="shopping-cart-link"]').click();

        cy.contains('Sauce Labs Backpack').should('be.visible');
        
        

        
    });

});