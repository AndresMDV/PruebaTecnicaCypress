Cypress.Commands.add('authentication', () => {
    cy.visit('/shared?token=4b8140da2164226f7d1ab0626547985903b')
    cy.get('#digit1').type('5')
    cy.get('#digit2').type('5')
    cy.get('#digit3').type('6')
    cy.get('#digit4').type('9')
    cy.get('button').contains('Ingresar').click()
    cy.get('app-organism-table-results', { timeout: 10000 }).should('be.visible')
});
