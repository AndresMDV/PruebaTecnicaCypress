import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
/* Scenario: loginOk */
Given('Ingreso a la pagina "ingresar el codigo de seguridad"', () => {
    cy.visit('/public/reports/shared?token=4b8140da2164226f7d1ab0626547985903b')
})
When('Ingreso el codigo de seguridad correcto', () => {
    cy.get('#digit1', { timeout: 10000 }).type('5')
    cy.get('#digit2').type('5')
    cy.get('#digit3').type('6')
    cy.get('#digit4').type('9')
})
When('Hago click en el boton de ingresar', () => {
    cy.get('button').contains('Ingresar').click()
})
Then('El sisema me debe mostrar el home de la aplicacion', () => {
    cy.get('app-organism-table-results', { timeout: 10000 }).should('be.visible')
})
/* Scenario: loginKo codigo incorrecto*/

When('Ingreso el codigo de seguridad incorrecto', () => {
    cy.get('#digit1', { timeout: 10000 }).type('0')
    cy.get('#digit2').type('0')
    cy.get('#digit3').type('0')
    cy.get('#digit4').type('0')
})

Then('El sistema no me permite ingresar', () => {
    cy.get('h1').contains("Ingresa el Código de Verificación").should('be.visible')
})
Then('Muestra el mensaje de error {string}', (message: string) => {
    cy.get('p').contains(message).should('be.visible')
})

/* Scenario: login ko sin datos */
When('Intento hacer click en el boton de ingresar', () => {
    return true
})
Then('El boton de ingresar no esta habilitado', () => {
    cy.get('button').contains('Ingresar').should('have.class', 'disabled:cursor-not-allowed')
})
