import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";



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

When('Hago click en el boton de Filtros', () => {
    cy.get('app-atom-filter-tab').should('be.visible')
        cy.get('app-atom-filter-tab').click()
        
})

When('Selecciono "Embarque" de las opciones', () => {

    cy.get('app-atom-select-input').contains('Seleccionar').click()
    cy.get('app-molecule-general-search-select span')
    .contains('Embarque')
    .should('be.visible')
    .click({force: true})
})

When('Filtro por {string} en el campo de búsqueda', (texto: string) => {
    cy.get('input[placeholder="Escribe aquí tu búsqueda"]').should('be.enabled')
    cy.get('input[placeholder="Escribe aquí tu búsqueda"]')
            .type(texto)
            .type('{enter}')
    })

Then('El sistema me muestra los datos filtrados', () => {
    const texto: string = "Prueba 1"
    cy.get('app-molecule-table-first-element', { timeout: 10000 }).each(($el) => {
        cy.wrap($el).should('contain', texto)
    })
})

Then('Muestra el tag con el filtro aplicado', () => {
    cy.get('app-atom-tag', { timeout: 10000 })
    .contains('Embarque: Prueba 1')
    .should('be.visible')

})
