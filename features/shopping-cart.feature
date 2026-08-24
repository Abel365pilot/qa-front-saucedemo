# language: es
@shopping-cart @regression
Característica: Gestión del carrito de compras
  Como cliente autenticado
  Quiero seleccionar y revisar productos
  Para preparar una compra correcta

  Antecedentes:
    Dado que el cliente ha iniciado sesión como "standard_user"

  Escenario: Agregar un producto desde el inventario
    Cuando agrega el producto "Sauce Labs Backpack" desde el inventario
    Entonces el indicador del carrito debe mostrar 1 producto
    Y el producto "Sauce Labs Backpack" debe quedar marcado como agregado

  Escenario: Ver el producto agregado en el carrito
    Dado que ha agregado el producto "Sauce Labs Bike Light" al carrito
    Cuando abre el carrito de compras
    Entonces debe ver el producto "Sauce Labs Bike Light" en el carrito
