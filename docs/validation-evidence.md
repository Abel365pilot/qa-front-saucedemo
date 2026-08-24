# Evidencia de validación local

**Fecha:** 24 de agosto de 2026

**Entorno:** Windows, Node.js 24.19.0, pnpm 11.19.0, Chromium headless

**Objetivo:** dejar un resultado reproducible previo a la publicación en GitHub Actions.

| Control | Comando | Resultado |
| --- | --- | --- |
| Lockfile reproducible | `pnpm install --frozen-lockfile --offline` | Dependencias actualizadas, sin cambios |
| TypeScript estricto | `pnpm typecheck` | 0 errores |
| Dependencias | `pnpm audit --audit-level high` | 0 vulnerabilidades conocidas |
| Suite aislada y paralela | `pnpm test:parallel` | 6/6 escenarios, 22/22 pasos Gherkin y 12/12 hooks de escenario aprobados |
| Configuración inválida | `SLOW_MO_MS=2abc` y `CUCUMBER_PARALLEL=2abc` | Ambos valores rechazados antes de abrir el navegador |

La última ejecución usó dos workers y produjo:

- `reports/cucumber-report.html`
- `reports/cucumber-report.json`
- `reports/cucumber-report.xml`

No se generaron capturas ni traces en la ejecución final porque los seis escenarios aprobaron. Esos artefactos se crean ante cualquier resultado distinto de aprobado. Al publicar el repositorio, GitHub Actions será la evidencia autoritativa de cada commit.
