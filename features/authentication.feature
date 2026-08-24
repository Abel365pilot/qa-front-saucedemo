# language: es
@authentication
Característica: Autenticación de clientes
  Como cliente de Sauce Demo
  Quiero iniciar sesión de forma segura
  Para acceder únicamente cuando mis credenciales son válidas

  @smoke @regression
  Escenario: Inicio de sesión válido con el usuario estándar
    Dado que el cliente abre la página de inicio de sesión
    Cuando inicia sesión con usuario "standard_user" y contraseña "secret_sauce"
    Entonces debe acceder al inventario

  @regression @negative
  Escenario: Rechazo de credenciales inválidas
    Dado que el cliente abre la página de inicio de sesión
    Cuando inicia sesión con usuario "invalid_user" y contraseña "invalid_password"
    Entonces debe ver el mensaje de error "Epic sadface: Username and password do not match any user in this service"

  @regression @negative
  Escenario: Rechazo del usuario bloqueado
    Dado que el cliente abre la página de inicio de sesión
    Cuando inicia sesión con usuario "locked_out_user" y contraseña "secret_sauce"
    Entonces debe ver el mensaje de error "Epic sadface: Sorry, this user has been locked out."
