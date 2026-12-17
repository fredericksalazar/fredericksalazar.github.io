# Implementation Plan: Análisis del salario mínimo 2027 en Colombia, gráfico comparativo frente a inflación y promoción de calculadoras salariales

**Branch**: `009-post-salario-minimo-2027` (sin crear rama en Git conforme a `ARQ-17`) | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-post-salario-minimo-2027/spec.md`

## Summary

Publicar el artículo de análisis sobre el acuerdo tripartito del salario mínimo 2027 en Colombia (+10,1 % a \$1.927.746; auxilio +18,13 % a \$294.254; total \$2.222.000) integrando la trayectoria histórica desde el primer mandato de Álvaro Uribe (2003–2027), su comparación frente a la inflación y llamados contextuales hacia las calculadoras salariales del sitio. Técnicamente se actualizan los contratos JSON públicos (`data_salario_minimo.json`, `data_inflacion.json`, `presidentes.json`), se añade una derivación pura `salarioMinimoInflacionJoin` en `derivations.ts`, se registra el nuevo `ChartDef` reutilizable `salario-minimo-vs-inflacion` (en azul de marca `#2563eb` y rojo semántico `#dc2626` con toggle «Ver en barras» y referencias a la izquierda), se genera la portada PNG RGB 1200×630 con `cover-hero.mjs` y se redacta el post `.mdx` con `FaqSchema`.

## Technical Context

**Language/Version**: TypeScript 5.9.3 (`astro/tsconfigs/strict`), Astro 6.4.8 (SSG + MDX), Node.js `>=22.12.0` (scripts `.mjs`)

**Primary Dependencies**: Astro, `@astrojs/mdx`, `sharp` (ya instalada, vía `scripts/lib/cover-hero.mjs`), Plotly.js 2.35.2 `basic` por CDN (sin dependencias nuevas, `ARQ-12`)

**Storage**: Archivos estáticos JSON en `public/data/` (`data_salario_minimo.json`, `data_inflacion.json`, `presidentes.json`) y colección MDX en `src/content/blog/`

**Testing**: `npx astro check`, `npm run build` (incluye `scripts/check-internal-links.mjs`) y revisión visual en `npm run dev` en tema claro y oscuro

**Target Platform**: Sitio estático SSG en GitHub Pages (`trailingSlash: 'always'`)

**Project Type**: Sitio web estático editorial y de visualización de datos públicos

**Performance Goals**: Carga de datos de gráficos en cliente vía caché compartida (`data-client.ts`) con bundle Plotly `basic`; HTML inicial indexable con tablas, KPIs y JSON-LD `FAQPage` (`ARQ-16`, `PRD-03`)

**Constraints**: Cero cifras hardcodeadas en `.ts`/`.astro` (`REGLA 1`, `REGLA 2`), og:image obligatoria en PNG RGB 1200×630 (`ARQ-10`), `tituloSeo` ≤ 60 caracteres y `descripcion` ≤ 160 caracteres (`ARQ-04`), sin operaciones Git por parte del agente (`ARQ-17`)

**Scale/Scope**: 3 archivos JSON actualizados en `public/data/`, 1 función pura en `derivations.ts`, 1 `ChartDef` nuevo registrado, 1 descripción de tag en `tags.ts`, 1 script de portada `.mjs` + 1 PNG generado, 1 post `.mdx` y actualización documental en `src/lib/observatorio/ARCHITECTURE.md`

## Constitution Check

*GATE: Evaluado antes de Phase 0 y re-verificado tras Phase 1 design.*

| # | Compuerta | Estado Pre-Diseño | Estado Post-Diseño | Evidencia |
| --- | --- | --- | --- | --- |
| **G1** | ¿La spec declara objetivo, pilar y KPI de `PRODUCT.md`? | ✅ Sí | ✅ Sí | `spec.md` §Contexto de producto declara O1/O2, pilares P4 y P3, y KPIs K1, K3, K4 y K6. |
| **G2** | ¿Todo dato nuevo viene de un pipeline/contrato JSON y muestra fuente y fecha? ¿Nada inventado? | ✅ Sí (con excepción aprobada a `ARQ-11`) | ✅ Sí | Datos oficiales verificados (MinTrabajo, DANE, BanRep) materializados en `public/data/*.json` con `ultima_actualizacion` y fuentes; excepción puntual a ejecución en `odc-data-pipeline` aprobada por el autor y registrada en *Complexity Tracking*. |
| **G3** | ¿Se reutilizó lo existente (componentes, `ChartDef`, fábricas) en vez de duplicar? | ✅ Sí | ✅ Sí | Se reutilizan `Chart.astro`, `PlotlyLoader.astro`, `Callout.astro`, `FaqSchema.astro`, `salario-minimo-historico`, `salario-minimo-variacion` y `scripts/lib/cover-hero.mjs`. |
| **G4** | ¿La interfaz cumple las reglas `UI-NN` (tokens, hero, card, toggle, etiquetas, color consultado)? | ✅ Sí | ✅ Sí | `salario-minimo-vs-inflacion` va en card (`UI-07`), incluye `vistas: ["linea", "barras"]` (`UI-08`), usa colores consultados y aprobados `#2563eb` y `#dc2626` desde `COLORS` (`UI-09`), etiquetas de referencia a la izquierda con `lineasReferencia()` (`UI-10`) y tokens compatibles con claro/oscuro (`UI-13`). |
| **G5** | ¿Sigue siendo estático, con el contenido de valor en el HTML y accesible? | ✅ Sí | ✅ Sí | SSG puro; prosa analítica, tablas comparativas y `FaqSchema` en el HTML inicial; `ariaLabel` y leyenda en el gráfico (`UI-12`). |
| **G6** | ¿Se respetan las reglas `ARQ-NN` y no hay dependencias nuevas sin justificar? | ✅ Sí | ✅ Sí | Cero dependencias nuevas (`ARQ-12`), rutas con barra final (`ARQ-03`), `tituloSeo` ≤ 60 y `descripcion` ≤ 160 (`ARQ-04`), PNG 1200×630 (`ARQ-10`), sin tocar Git (`ARQ-17`). |
| **G7** | ¿Las tareas incluyen la definición de terminado y la actualización de `agents/` / docs de módulo? | ✅ Sí | ✅ Sí | Incluye actualización de `src/lib/observatorio/ARCHITECTURE.md` y `scripts/lib/cover-hero.mjs`, más `npx astro check`, `npm run build` y verificación visual claro/oscuro. |

## Project Structure

### Documentation (this feature)

```text
specs/009-post-salario-minimo-2027/
├── spec.md              # Especificación funcional y contexto de producto
├── plan.md              # Este plan de implementación
├── research.md          # Decisiones de datos, metodología y diseño visual
├── data-model.md        # Contratos JSON, entidad derivada y frontmatter MDX
├── quickstart.md        # Guía reproducible de validación
├── checklists/
│   └── requirements.md  # Checklist de calidad de la especificación
├── contracts/
│   └── chart-def.md     # Contrato del ChartDef salario-minimo-vs-inflacion
└── tasks.md             # Lista ejecutable de tareas (/speckit-tasks)
```

### Source Code (repository root)

```text
public/
├── data/
│   ├── data_salario_minimo.json                 # + vigencia 2027-12 ($1.927.746 / +10,1% / auxilio $294.254)
│   ├── data_inflacion.json                      # + corte 2026-11 (IPC anual 6,62%, mensual 0,37%, TPM 12,25%)
│   └── presidentes.json                         # + periodo presidencial 2026-08-07 a 2030-08-07
└── images/blog/
    └── salario-minimo-colombia-2027-cover.png   # Portada OpenGraph PNG RGB 1200x630

scripts/
├── lib/cover-hero.mjs                           # Actualización de comentario de consumidores
└── build-salario-minimo-cover-hero.mjs          # Generador reproducible de portada desde data_salario_minimo.json

src/
├── content/blog/
│   └── salario-minimo-colombia-2027-acuerdo-analisis-historico.mdx
├── data/
│   └── tags.ts                                  # Descripción editorial para etiqueta 'salario-minimo'
└── lib/observatorio/
    ├── ARCHITECTURE.md                          # Documentación del nuevo ChartDef en historico.ts
    ├── derivations.ts                           # Helper puro salarioMinimoInflacionJoin()
    └── chart-defs/
        ├── historico.ts                         # ChartDef salarioMinimoVsInflacion
        └── index.ts                             # Registro en BASE_DEFS
```

**Structure Decision**: Se mantiene intacta la arquitectura monolítica SSG de Astro, agregando únicamente una función pura en `derivations.ts`, un `ChartDef` en `chart-defs/historico.ts`, un script generador de portada sobre `scripts/lib/cover-hero.mjs` y el artículo `.mdx` en `src/content/blog/`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| Actualización directa de `public/data/data_salario_minimo.json` y `public/data/data_inflacion.json` en lugar de sincronización desde `odc-data-pipeline` (`ARQ-11`) | El acuerdo salarial de 2027 se anunció la noche del 15 de diciembre de 2026 y el autor confirmó que, al ejecutar `odc-data-pipeline`, las fuentes upstream automatizadas aún no entregaban los nuevos registros; instruyó explícitamente poblar los datos oficiales verificados. | Postergar el artículo hasta que Wikipedia/upstream actualice sus tablas sacrificaría la ventana de oportunidad noticiosa (KPIs K1/K3/K6), y dejar los JSON en 2026 haría que los gráficos y calculadoras contradijeran el artículo (`SC-001`). |
