Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

function marcarCheckboxDoArquivo(nomeArquivo) {
  cy.contains(nomeArquivo)
    .parents('[role="row"]')
    .first() 
    .within(() => {
      cy.get('input[type="checkbox"]').check({ force: true });
    });
}

describe('VerCurso', () => {
    it('Criar um curso', () => {
        //Arange
        cy.visit('https://leapcert.com.br/')
        cy.contains('Entrar').click()
        cy.get('[placeholder="Digite seu usuário"]').type('MatheusAumoço')
        cy.get('[placeholder="Digite sua senha"]').type('123')
        cy.contains('Entrar').click()
        cy.viewport(1920, 1080)

        cy.get('.mt-2 > .min-w-0 > :nth-child(2) > .whitespace-nowrap').click()
        cy.get('.gap-3 > .text-sm').click()
        cy.url().should('eq','https://leapcert.com.br/home/cursos/create')
        cy.contains('Cancelar').click()
        cy.url().should('eq','https://leapcert.com.br/home/cursos')
        cy.get('.gap-3 > .text-sm').click()
        cy.wait(2000)

        cy.get('input.h-12').type('Cypress curso teste')

        cy.get('select').select('Programação');

        cy.get('textarea.min-h-32').type('Descrição genérica leapfrogger.');

        cy.contains('Criar Curso').click()


    })

    it('Apagar o curso', () => {
        cy.visit('https://minio.console.leapcert.com.br/login')
        cy.get('[id="accessKey"]').type('leapcert')
        cy.get('[id="secretKey"]').type('passwordLeapcert')
        cy.get('.button-label').click()
        cy.get('#acknowledge-confirm > .button-label').click()
        cy.viewport(1920, 1080)
        marcarCheckboxDoArquivo('Cypress curso teste') 
        cy.get(':nth-child(6) > .sc-dhKdcB > .sc-bmzYkS').click()
        cy.get('#confirm-ok > .button-label').click()
        cy.contains('Cypress curso teste').should('not.exist')
    })
})