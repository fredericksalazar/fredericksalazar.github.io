---
description: "Task list for 009-post-salario-minimo-2027"
---

# Tasks: Análisis del salario mínimo 2027 en Colombia, gráfico comparativo frente a inflación y promoción de calculadoras salariales

**Input**: Design documents from `/specs/009-post-salario-minimo-2027/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/chart-def.md`, `quickstart.md`

**Tests**: No automated test suite tasks requested; verification relies on `npx astro check`, `npm run build` (including `scripts/check-internal-links.mjs`) and visual theme verification per `quickstart.md`.

**Organization**: Tasks are grouped by foundational data updates and user stories (`US1`, `US2`, `US3`) to keep traceability clear.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`[US1]`, `[US2]`, `[US3]`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare editorial tag metadata and cover script conventions

- [X] T001 [P] Add editorial description for `'salario-minimo'` tag key in `src/data/tags.ts`
- [X] T002 [P] Update consumer docstring list in `scripts/lib/cover-hero.mjs` to document `build-salario-minimo-cover-hero.mjs`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Update the three shared JSON contracts in `public/data/` so all charts, KPIs, cover scripts, and calculators consume a single source of truth (`FR-001`, `SC-001`)

**⚠️ CRITICAL**: Must complete before chart, cover, and article tasks

- [X] T003 [P] Prepend vigencia `"2027-12"` (`salario_minimo: 1927746`, `salario_minimo_delta: 176841`, `salario_minimo_variacion: "subio"`, `variacion_pct: 10.1`, `auxilio_transporte: 294254`, `total_con_auxilio: 2222000`, keeping `serie` descending per `REGLA 5`) and update `historico["2027"] = 1927746`, `historico_auxilio["2027"] = 294254`, `indicadores` (`salario_minimo`, `auxilio_transporte`, `variacion_anual`), `metadata.cobertura` (`ultimo_periodo: "2027-12"`, `total_registros: 44`), and `metadata.ultima_actualizacion` in `public/data/data_salario_minimo.json`
- [X] T004 [P] Prepend period `"2026-11"` (`inflacion_anual: 6.62`, `inflacion_anual_delta: 0.32`, `inflacion_anual_variacion: "subio"`, `inflacion_mensual: 0.37`, `inflacion_mensual_delta: 0.17`, `inflacion_mensual_variacion: "subio"`, `tasa_interes: 12.25`, `tasa_interes_delta: 0.0`, `tasa_interes_variacion: "igual"`, `spread: 5.63`, `spread_delta: -0.32`, `spread_variacion: "bajo"`) and update `indicadores`, `metadata.cobertura` (`ultimo_periodo: "2026-11"`, `total_registros: 275`), and `metadata.ultima_actualizacion` in `public/data/data_inflacion.json`
- [X] T005 [P] Append presidential term `{ id: "de-la-espriella", nombre: "Abelardo de la Espriella", partido: "Defensores de la Patria", inicio: "2026-08-07", fin: "2030-08-07", color: "#2563eb" }` in `public/data/presidentes.json`

**Checkpoint**: Shared data contracts updated and consistent across the entire site

---

## Phase 3: User Story 2 - Exploración visual interactiva del salario mínimo frente a la inflación (Priority: P2, built prior to MDX embedding)

**Goal**: Implement and register the reusable `salario-minimo-vs-inflacion` chart comparing annual SMMLV % variation against prior-year caused inflation from 2003 to 2027 (`FR-002`, `FR-003`, `SC-002`)

**Independent Test**: Render `<Chart id="salario-minimo-vs-inflacion" />` and verify two series (`#2563eb` brand blue and `#dc2626` semantic inflation red), legend, left-aligned reference labels via `lineasReferencia()`, «Ver en barras» switch, and dark/light theme adaptation

- [X] T006 [US2] Implement pure function `salarioMinimoInflacionJoin(smlv, inflacion, desdeAnio = 2003)` returning `SalarioMinimoInflacionPunto[]` (`anio >= String(desdeAnio)`, `variacion_pct !== null`, resolving `T - 1` inflation via `YYYY-12` in `serie` → latest published month of `T - 1` in `serie` → `historico[T - 1]`, and `brechaRealPp = round2(variacionSmlv - inflacionCausada)`) in `src/lib/observatorio/derivations.ts`
- [X] T007 [US2] Define `salarioMinimoVsInflacion` (`id: "salario-minimo-vs-inflacion"`, `datasets: ["salario-minimo", "inflacion"]`, `vistas: ["linea", "barras"]`, `height: 420`, `COLORS.brand` for SMMLV and `COLORS.inflacion` for caused inflation, `showlegend: true`, `lineasReferencia()` with left labels, `ariaLabel`) in `src/lib/observatorio/chart-defs/historico.ts`
- [X] T008 [US2] Register `salarioMinimoVsInflacion` in `BASE_DEFS` inside `src/lib/observatorio/chart-defs/index.ts`

**Checkpoint**: `<Chart id="salario-minimo-vs-inflacion" />` is registered and ready for reuse in MDX or any dashboard

---

## Phase 4: User Story 1 - Lectura del acuerdo del salario mínimo 2027 y evolución histórica desde 2003 (Priority: P1) 🎯 MVP

**Goal**: Generate the 1200×630 PNG RGB OpenGraph cover and write the comprehensive analytical MDX blog post covering the Dec 15, 2026 agreement for 2027, nominal/percentage evolution since Álvaro Uribe (2003–2027), comparison vs. inflation, presidential balance, FAQs, and official sources (`FR-004`, `FR-005`, `FR-006`, `FR-007`, `FR-009`, `SC-001`, `SC-004`, `SC-005`)

**Independent Test**: Run `node scripts/build-salario-minimo-cover-hero.mjs` to produce a 1200×630 3-channel PNG and verify `/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico/` renders complete analysis, interactive chart cards, tables, and JSON-LD `FAQPage`

- [X] T009 [P] [US1] Create cover generator `scripts/build-salario-minimo-cover-hero.mjs` reading `public/data/data_salario_minimo.json` and `scripts/lib/cover-hero.mjs` to output 1200×630 3-channel RGB PNG `public/images/blog/salario-minimo-colombia-2027-cover.png`, and execute it to generate the cover image
- [X] T010 [US1] Author analytical post `src/content/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico.mdx` with strict frontmatter (`tituloSeo` ≤ 60 chars, `descripcion` ≤ 160 chars, `fecha: 2026-12-16`, `tipo: "analisis"`, `destacado: true`, `imagen: "/images/blog/salario-minimo-colombia-2027-cover.png"`), `<PlotlyLoader />`, `<FaqSchema />` (≥ 5 Q&As), card-mode `<Chart id="salario-minimo-historico" />`, `<Chart id="salario-minimo-variacion" />`, and `<Chart id="salario-minimo-vs-inflacion" />`, presidential balance tables (Uribe 2003–2010 to De la Espriella 2027), and official methodology/sources

**Checkpoint**: Core article and OpenGraph cover complete and synchronized with public datasets

---

## Phase 5: User Story 3 - Conversión hacia las calculadoras salariales del Observatorio (Priority: P3)

**Goal**: Integrate prominent, contextual CTAs and canonical trailing-slash links inside the article toward `/calculadoras/sueldo-vs-inflacion/` (primary focus), `/calculadoras/cuanto-ganas/` (complementary distribution check), `/calculadoras/`, and `/observatorio/empleo/` (`FR-008`, `FR-010`, `SC-005`)

**Independent Test**: Verify the rendered article includes `<Callout>` CTA blocks and valid trailing-slash links to both calculators and the Observatorio employment dashboard, and verify `sueldo-vs-inflacion` works seamlessly with the updated 2027 SMMLV and Nov 2026 IPC datasets

- [X] T011 [US3] Integrate contextual `<Callout>` promotional blocks and canonical trailing-slash links to `/calculadoras/sueldo-vs-inflacion/`, `/calculadoras/cuanto-ganas/`, `/calculadoras/`, `/observatorio/`, and `/observatorio/empleo/` inside `src/content/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico.mdx`

**Checkpoint**: Funnel from blog post to interactive calculators and Observatorio dashboards is complete

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Documentation updates (`Constitution Check G7`), type safety, static build + link checker, and visual theme verification (`FR-010`, `SC-002`, `SC-003`)

- [X] T012 [P] Document `salarioMinimoVsInflacion` under `historico.ts` in `src/lib/observatorio/ARCHITECTURE.md`
- [X] T013 Run `npx astro check` and `npm run build` (including `scripts/check-internal-links.mjs`) to confirm 0 type errors, 0 build errors, and 100 % valid internal trailing-slash links
- [X] T014 Verify visual rendering in `npm run dev` on `/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico/` and `/calculadoras/sueldo-vs-inflacion/` across light and dark themes (`quickstart.md`)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 and T002 run in parallel immediately.
- **Foundational (Phase 2)**: T003, T004, and T005 run in parallel and block Phases 3–6.
- **User Story 2 (Phase 3)**: T006 → T007 → T008 (ordered before US1 MDX authoring so `<Chart id="salario-minimo-vs-inflacion" />` resolves at build time).
- **User Story 1 (Phase 4)**: T009 runs once T003 is ready; T010 depends on T008 and T009.
- **User Story 3 (Phase 5)**: T011 integrates/verifies calculator CTAs in `src/content/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico.mdx`.
- **Polish (Phase 6)**: T012 runs in parallel; T013 and T014 validate the complete build and UI.
