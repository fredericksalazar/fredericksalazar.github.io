# Quickstart & Validation Guide: `009-post-salario-minimo-2027`

## Prerrequisitos

- Node.js `>= 22.12.0`
- Dependencias instaladas (`npm install` ya presente en el workspace)

## Pasos de validación de extremo a extremo

1. **Generar y verificar portada OpenGraph (1200×630 PNG RGB)**:
   ```bash
   node scripts/build-salario-minimo-cover-hero.mjs
   ```
   Resultado esperado: `OK -> public/images/blog/salario-minimo-colombia-2027-cover.png  1200x630 3ch`.

2. **Verificación de tipos estricta (`ARQ-10` / Quality Gate)**:
   ```bash
   npx astro check
   ```
   Resultado esperado: `0 errors` nuevos.

3. **Compilación estática y verificación de enlaces internos (`ARQ-03`)**:
   ```bash
   npm run build
   ```
   Resultado esperado: build exitoso de Astro y `check-internal-links.mjs` con 0 enlaces rotos y 100 % de rutas internas con barra final `/`.

4. **Revisión visual en servidor local (tema claro y oscuro)**:
   ```bash
   npm run dev
   ```
   - Abrir `/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico/`.
   - Confirmar que los tres gráficos (`salario-minimo-historico`, `salario-minimo-variacion` y `salario-minimo-vs-inflacion`) se muestran en tarjeta, cargan sin pasar por `data-state="error"`, conmutan entre línea y barras y responden al cambio entre tema claro y oscuro.
   - Confirmar que los enlaces a `/calculadoras/sueldo-vs-inflacion/` y `/calculadoras/cuanto-ganas/` abren correctamente y muestran el salario mínimo actualizado a 2027 (`$1.927.746`) y el IPC a noviembre de 2026 (`6,62 %`).
