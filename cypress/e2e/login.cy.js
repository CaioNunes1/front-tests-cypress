describe('Login', () => {
    // beforeEach(() => {
    //     
    // });
    it('Realizar login com sucesso', () => {
        //arrange
        cy.visit('https://www.saucedemo.com/');
        //act
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");
        cy.get('[data-test="login-button"]').click();
        //assert
        cy.url().should("eq","https://www.saucedemo.com/inventory.html")
    });
    it("Realizar teste com usuário não existente",()=>{
        //arrange
        cy.visit('https://www.saucedemo.com/');
        
        //act
        cy.get('[data-test="username"]').type("error_user")
        cy.get('[data-test="password"]').type("fasfasas");
        cy.get('[data-test="login-button"]').click();
        //assert
        cy.get('[data-test="error"]').should("contain.text",
            "Epic sadface: Username and password do not match any user in this service"
        )
        cy.url().should("eq","https://www.saucedemo.com/")

    })
});