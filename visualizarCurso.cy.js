Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});


describe('VerCurso', () => {
    it('Visualizar os cursos do site', () => {
        //Arange
        cy.visit('https://leapcert.com.br/')
        cy.contains('Entrar').click()
        cy.url().should('eq','https://leapcert.com.br/login')
        cy.get('[placeholder="Digite seu usuário"]').type('MatheusAumoço')
        cy.get('[placeholder="Digite sua senha"]').type('123')
        cy.contains('Entrar').click()
        cy.url().should('eq','https://leapcert.com.br/home')
        cy.contains('Login feito com sucesso').should('be.visible')
        cy.viewport(1920, 1080)

        //Act
        cy.get('.mt-2 > .min-w-0 > :nth-child(2) > .whitespace-nowrap').click()
        cy.url().should('eq','https://leapcert.com.br/home/cursos')
        cy.get(':nth-child(1) > .relative > .inset-0').click()
        cy.url().should('eq','https://leapcert.com.br/home/cursos/1')

        cy.contains('Trilha de aprendizado').click()
        cy.contains('Introdução ao MinIO e ao Armazenamento de Objetos').should('be.visible')

        cy.contains('Forum de discussão').click()
        cy.contains('Estou recebendo uma exceção de conexão ao tentar usar o MinioClient').should('be.visible')

        cy.contains('Conteúdos').click()
        cy.get(':nth-child(2) > .w-full > .text-sm').click({force: true})
        cy.contains('Lab 3 Regressão Logística.py').should('be.visible')
        cy.contains('Baixar Arquivo').click()
        cy.wait(2000)

        cy.task('arquivoExiste', {
        nome: 'proxyImage',        
        pasta: 'cypress/downloads',    
        }).should('be.true');

        cy.task('deletarArquivo', {
        nome: 'proxyImage',       
        pasta: 'cypress/downloads',   
        }).should('be.true');

        cy.task('arquivoExiste', {
        nome: 'proxyImage',        
        pasta: 'cypress/downloads',    
        }).should('be.false');

        cy.contains('Provas e atividades').click()
        cy.contains('Quiz: Fundamentos do MinIO e Armazenamento de Objetos').should('be.visible')

        cy.contains('Anotações').click()
        cy.get('[placeholder="Título da anotação"]').should('be.visible')

        cy.contains('Certificado').click()
        cy.contains('Certificado de Participação').should('be.visible')

        cy.contains('Fale com o professor').click()
        cy.contains('Envie uma mensagem diretamente para o professor do curso:').should('be.visible')





    })

})