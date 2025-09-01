Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('login', () => {
    it('Realizar login com sucesso', () => {
        //Arange
        cy.visit('https://leapcert.com.br/')
        cy.contains('Entrar').click()
        cy.url().should('eq','https://leapcert.com.br/login')

        //Act
        cy.get('[placeholder="Digite seu usuário"]').type('MatheusAumoço')
        cy.get('[placeholder="Digite sua senha"]').type('123')
        cy.contains('Entrar').click()

        //Assert
        cy.url().should('eq','https://leapcert.com.br/home')
        cy.contains('Login feito com sucesso').should('be.visible')
    })

    it('Realizar login com credenciais erradas', () => {
        //Arange
        cy.visit('https://leapcert.com.br/')
        cy.contains('Entrar').click()
        cy.url().should('eq','https://leapcert.com.br/login')

        //Act
        cy.get('[placeholder="Digite seu usuário"]').type('usuarionaoexistente')
        cy.get('[placeholder="Digite sua senha"]').type('senha')
        cy.contains('Entrar').click()

        //Assert
        cy.url().should('eq','https://leapcert.com.br/login')
        cy.contains('Erro ao fazer login')
    })
    
    it('Desconectar', () => {
        //Arange
        cy.visit('https://leapcert.com.br/')
        cy.contains('Entrar').click()
        cy.url().should('eq','https://leapcert.com.br/login')
        cy.get('[placeholder="Digite seu usuário"]').type('MatheusAumoço')
        cy.get('[placeholder="Digite sua senha"]').type('123')
        cy.contains('Entrar').click()

        //Act
        cy.get('.p-2 > .inline-flex').click()
        cy.url().should('eq','https://leapcert.com.br/')
        cy.contains('Entrar').click()
        //Assert
        cy.url().should('eq','https://leapcert.com.br/login')
    })
})