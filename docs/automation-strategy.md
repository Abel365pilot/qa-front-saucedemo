# Estrategia de automatización FrontEnd

## Objetivo y alcance

La suite valida la ruta crítica de compra de Sauce Demo y los controles de autenticación requeridos por el reto. Cada escenario es independiente y comienza con un `BrowserContext` nuevo, por lo que cookies, almacenamiento local y carrito no se comparten entre pruebas.

## Trazabilidad

| Criterio de aceptación | Escenario automatizado | Nivel |
| --- | --- | --- |
| Inicio de sesión válido | Inicio de sesión válido con el usuario estándar | Smoke / regresión |
| Rechazo de credenciales inválidas | Rechazo de credenciales inválidas | Negativo / regresión |
| Usuario bloqueado | Rechazo del usuario bloqueado | Negativo / regresión |
| Agregar producto | Agregar un producto desde el inventario | Regresión |
| Ver contenido del carrito | Ver el producto agregado en el carrito | Regresión |
| Completar la compra | Completar una compra hasta su confirmación | Smoke / regresión |

## Diseño

Se aplica **Page Object Model**. Las páginas encapsulan selectores y acciones de UI; las definiciones de pasos expresan intención de negocio y no conocen detalles del DOM. `SauceDemoWorld` actúa como contexto por escenario y entrega las instancias de página necesarias.

La suite usa Cucumber como único runner. Playwright aporta la API del navegador y aserciones web-first; no se ejecuta el runner de Playwright Test.

## Decisiones de estabilidad

- Selectores basados principalmente en el atributo estable `data-test`.
- Aserciones web-first, sin esperas fijas ni `sleep`.
- Navegador compartido por worker y contexto aislado por escenario.
- Sin reintentos por defecto: un fallo no se oculta como intermitencia.
- Captura PNG y trace ZIP para cualquier resultado distinto de aprobado.
- Datos de compra deterministas y productos identificados por nombre visible.

## Evidencia y diagnóstico

Cada ejecución produce reportes HTML, JSON y JUnit en `reports/`. Ante cualquier escenario no aprobado también se guarda una captura en `screenshots/` y un trace en `traces/`. El trace se abre con `pnpm exec playwright show-trace <archivo.zip>`.

## Integración continua

GitHub Actions instala dependencias desde el lockfile, instala Chromium con sus dependencias del sistema, ejecuta los seis escenarios y conserva reportes/evidencias aunque falle el job.

## Límites y riesgos

La suite depende de la disponibilidad y del contrato visual de `saucedemo.com`. Una caída externa, protección anti-bot o cambio de `data-test` puede producir fallos sin que el código del proyecto haya cambiado. No se automatizan pagos reales: Sauce Demo confirma una compra simulada.
