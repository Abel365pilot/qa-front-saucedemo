# language: es
@checkout @smoke @regression
Característica: Confirmación de compra
  Como cliente de Sauce Demo
  Quiero completar el checkout
  Para confirmar la compra del producto seleccionado

  Escenario: Completar una compra hasta su confirmación
    Dado que el cliente ha iniciado sesión como "standard_user"
    Y que ha agregado el producto "Sauce Labs Backpack" al carrito
    Y ha abierto el carrito de compras
    Cuando completa el checkout con nombre "Prueba", apellido "Automatizada" y código postal "00000"
    Entonces debe ver la confirmación "Thank you for your order!"
