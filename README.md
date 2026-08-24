# Reto de Automatización QA - FrontEnd

[![FrontEnd E2E](https://github.com/Abel365pilot/qa-front-saucedemo/actions/workflows/e2e.yml/badge.svg)](https://github.com/Abel365pilot/qa-front-saucedemo/actions/workflows/e2e.yml)

Suite E2E para [Sauce Demo](https://www.saucedemo.com/) construida con **TypeScript**, **Playwright**, **Cucumber/Gherkin** y **Page Object Model**.

## Cobertura

La suite contiene seis escenarios independientes:

1. Inicio de sesión válido con `standard_user`.
2. Rechazo de credenciales inválidas.
3. Rechazo de `locked_out_user`.
4. Agregar un producto desde el inventario.
5. Verificar el producto agregado en el carrito.
6. Completar el checkout hasta `Thank you for your order!`.

## Requisitos

- Node.js 22, 24 o 26+ (recomendado: 24).
- pnpm 11.19.0 o superior.
- Acceso HTTPS a `https://www.saucedemo.com`.

## Instalación reproducible

```bash
git clone https://github.com/Abel365pilot/qa-front-saucedemo.git
cd qa-front-saucedemo
corepack enable
corepack prepare pnpm@11.19.0 --activate
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
```

Si la distribución de Node no incluye `corepack`, instale el gestor fijado con
`npm install --global pnpm@11.19.0` y continúe desde `pnpm install --frozen-lockfile`.

En Linux/CI use `pnpm exec playwright install --with-deps chromium` para instalar también las dependencias del sistema.

No se requieren secretos. `standard_user`, `locked_out_user` y `secret_sauce` son credenciales públicas suministradas por el reto y por el sitio de demostración.

## Ejecución

```bash
# Suite completa en modo headless
pnpm test

# Navegador visible
pnpm test:headed

# Etiquetas
pnpm test:smoke
pnpm test:regression

# Dos workers con contextos aislados
pnpm test:parallel

# Verificación estática sin ejecutar el navegador
pnpm typecheck
```

La suite completa debe terminar con `6 scenarios (6 passed)` y cero fallos. Con `test:parallel`, los mismos seis escenarios se distribuyen entre dos workers manteniendo un contexto de navegador aislado por escenario.

Copie `.env.example` como `.env` solo si necesita cambiar la configuración. Valores disponibles:

| Variable | Predeterminado | Uso |
| --- | --- | --- |
| `BASE_URL` | `https://www.saucedemo.com` | Aplicación objetivo |
| `HEADLESS` | `true` | Oculta o muestra Chromium |
| `SLOW_MO_MS` | `0` | Demora diagnóstica entre acciones |
| `DEFAULT_TIMEOUT_MS` | `15000` | Tiempo máximo de pasos/aserciones |
| `CUCUMBER_PARALLEL` | `1` | Cantidad de workers |

## Resultados

Después de `pnpm test`:

- `reports/cucumber-report.html`: reporte navegable.
- `reports/cucumber-report.json`: resultado estructurado.
- `reports/cucumber-report.xml`: resultado JUnit para CI.
- `screenshots/`: capturas PNG ante cualquier escenario no aprobado.
- `traces/`: trazas Playwright ZIP ante cualquier escenario no aprobado.

Para abrir una traza:

```bash
pnpm exec playwright show-trace traces/<archivo>.zip
```

## Integración continua

GitHub Actions instala el lockfile de forma estricta, valida los tipos, audita todas las dependencias, instala Chromium y ejecuta toda la suite. Los reportes se conservan durante 14 días incluso si el job falla, de modo que cada resultado puede revisarse sin repetir la ejecución local.

## Arquitectura

```text
features/                 Escenarios Gherkin en español
src/pages/                Page Objects
src/step-definitions/     Traducción de Gherkin a acciones
src/support/              Custom World, hooks y configuración
docs/automation-strategy.md
.github/workflows/e2e.yml
```

Cucumber es el runner. Playwright controla Chromium y aporta aserciones web-first. Cada escenario crea un `BrowserContext` nuevo; el navegador se reutiliza únicamente para reducir costo sin compartir estado.

La estrategia, trazabilidad y riesgos están documentados en [`docs/automation-strategy.md`](docs/automation-strategy.md). La última comprobación local queda resumida en [`docs/validation-evidence.md`](docs/validation-evidence.md).
