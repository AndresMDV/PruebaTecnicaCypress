Feature: Test e2e de filtro.

  Scenario: Mostrando los resultados filtrados por embarque.
    Given Ingreso a la pagina "ingresar el codigo de seguridad"
    When Ingreso el codigo de seguridad correcto
    And Hago click en el boton de ingresar
    And Hago click en el boton de Filtros
    And Selecciono "Embarque" de las opciones
    And Filtro por "Prueba 1" en el campo de búsqueda
    Then El sistema me muestra los datos filtrados
    And Muestra el tag con el filtro aplicado
