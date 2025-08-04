Feature: Test de login.

  Scenario: loginOk
    Given Ingreso a la pagina "ingresar el codigo de seguridad"
    When Ingreso el codigo de seguridad correcto
    And Hago click en el boton de ingresar
    Then El sisema me debe mostrar el home de la aplicacion

  Scenario: loginKo codigo incorrecto
    Given Ingreso a la pagina "ingresar el codigo de seguridad"
    When Ingreso el codigo de seguridad incorrecto
    And Hago click en el boton de ingresar
    Then El sistema no me permite ingresar
    And Muestra el mensaje de error "Código incorrecto. Por favor ingresa el código correcto para tener acceso"

  Scenario: login ko sin datos
    Given Ingreso a la pagina "ingresar el codigo de seguridad"
    When Intento hacer click en el boton de ingresar
    Then El boton de ingresar no esta habilitado
    And El sistema no me permite ingresar
