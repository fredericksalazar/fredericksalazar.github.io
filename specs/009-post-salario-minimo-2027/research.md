# Research: Análisis del salario mínimo 2027 en Colombia y gráfico comparativo frente a inflación

**Feature**: `009-post-salario-minimo-2027`
**Date**: 2026-12-16

---

## R1 · Cifras oficiales verificadas (acuerdo salarial 2027 e IPC noviembre 2026)

- **Decision**: Actualizar `public/data/data_salario_minimo.json` con la vigencia `2027-12`, `public/data/data_inflacion.json` con el corte `2026-11` y `public/data/presidentes.json` con el periodo presidencial `2026-08-07` a `2030-08-07`.
- **Rationale**:
  - El 15 de diciembre de 2026 la Comisión Permanente de Concertación de Políticas Salariales y Laborales (Gobierno nacional, gremios empresariales y centrales obreras) acordó por consenso el salario mínimo para 2027, poniendo fin a tres años consecutivos fijados por decreto (2024, 2025 y 2026):
    - **SMMLV 2027**: `$1.927.746` COP (`+$176.841` frente a `$1.750.905` de 2026, variación de **`10,1 %`**).
    - **Auxilio de transporte 2027**: `$294.254` COP (`+$45.159` frente a `$249.095` de 2026, variación de **`18,13 %`**).
    - **Total con auxilio 2027**: `$2.222.000` COP (`+$222.000` frente a `$2.000.000` de 2026, variación conjunta de **`11,1 %`**).
    - **Salario integral mínimo 2027** (13 SMMLV): `$25.060.698` COP.
    - **Insumos técnicos de la mesa**: IPC interanual DANE a noviembre de 2026 de **`6,62 %`** (variación mensual `0,37 %`, frente a `0,07 %` en noviembre de 2025 y `5,30 %` anual en noviembre de 2025) y Productividad Total de los Factores (PTF) certificada por el DANE en **`0,15 %`**. La tasa de intervención del Banco de la República en noviembre de 2026 permaneció en **`12,25 %`** (`spread` real ex-post: **`5,63 pp`**).
  - El autor ejecutó previamente `odc-data-pipeline`, pero las fuentes upstream automatizadas aún no reflejaban el anuncio de la noche anterior; el autor instruyó explícitamente poblar los contratos con las cifras oficiales verificadas. La guarda `ARQ-18` (`check_no_regression=True`) impedirá cualquier regresión posterior cuando corra el cron del pipeline.
- **Alternatives considered**:
  - Mantener los gráficos hasta 2026 y citar 2027 solo en prosa: descartado por el autor y porque rompería `SC-001` (sincronía entre prosa, gráficos, portada y calculadoras).

---

## R2 · Metodología de cruce entre salario mínimo e inflación causada (2003–2027)

- **Decision**: Comparar el incremento porcentual decretado/acordado para la vigencia `T` (`variacion_pct` de `T`) contra la **inflación anual causada de referencia del año `T - 1`**, que constituye el piso constitucional de negociación en Colombia (Sentencia C-815 de 1999 de la Corte Constitucional y Ley 278 de 1996).
- **Rationale**:
  - En diciembre del año `T - 1` se negocia el ajuste del año `T` para reponer al menos la inflación acumulada en `T - 1` más productividad. Además, para `T = 2027` aún no existe inflación causada de `2027`, mientras que sí existe la referencia oficial de `2026` (`6,62 %` interanual a noviembre de 2026).
  - Resolución determinista de la inflación de `T - 1` desde `public/data/data_inflacion.json` (cero literales numéricos en código):
    1. Si existe fila `${T - 1}-12` con `inflacion_anual !== null` en `inflacion.serie` (disponible para `T - 1 ∈ [2004, 2025]`, es decir vigencias `2005–2026`), se usa ese IPC interanual de cierre de diciembre del DANE.
    2. Si `inflacion.serie` tiene meses publicados para `T - 1` pero aún no diciembre (`T - 1 = 2026`, vigencia `2027`), se toma el `inflacion_anual` del último mes publicado de `T - 1` (`2026-11`: `6,62 %`).
    3. Para años anteriores al inicio de `inflacion.serie` (`T - 1 ∈ {2002, 2003}`, vigencias `2003` y `2004`), se usa `inflacion.historico[String(T - 1)]` del mismo JSON (serie anual Banco Mundial / DANE), documentando la nota metodológica en `fuenteTexto` y en la sección de metodología del post (donde también se contrasta el cierre puntual DANE de diciembre de 2002 [`6,99 %`] y 2003 [`6,49 %`] y el efecto ex-post de picos inflacionarios como 2022 [`13,12 %`]).
- **Alternatives considered**:
  - Comparar incremento de `T` contra inflación del mismo año `T`: descartado como eje principal porque deja a `2027` sin par comparable y no refleja la regla institucional con la que se pacta el salario en diciembre de `T - 1`; sí se comenta en el texto el efecto ex-post en años de aceleración inflacionaria (como 2015, 2021 y 2022).

---

## R3 · Diseño visual y técnico del `ChartDef` `salario-minimo-vs-inflacion`

- **Decision**: Definir `salarioMinimoVsInflacion` en `src/lib/observatorio/chart-defs/historico.ts`, registrarlo en `src/lib/observatorio/chart-defs/index.ts` y apoyar su cálculo en la función pura `salarioMinimoInflacionJoin` de `src/lib/observatorio/derivations.ts`.
- **Rationale**:
  - Cumple `ARQ-07`, `ARQ-19` y `REGLA 4`/`REGLA 10`: cero componentes `.astro` nuevos, reutiliza `Chart.astro` y `ChartContainer.astro`.
  - Cumple `UI-07` (se renderiza como `<Chart id="salario-minimo-vs-inflacion" />` en formato card), `UI-08` (`vistas: ["linea", "barras"]` activa automáticamente el interruptor «Ver en barras» y el soporte automático de presidente en barras de `Chart.astro`), `UI-09` (colores aprobados por el autor: `COLORS.brand` `#2563eb` para incremento del SMMLV y `COLORS.inflacion` `#dc2626` para inflación causada), `UI-10` (referencia `Prom` generada con `lineasReferencia()` con etiqueta a la izquierda) y `UI-12` (`ariaLabel` descriptivo y `showlegend: true` para dos series).
- **Alternatives considered**:
  - Crear un componente Astro separado para el blog: rechazado por `REGLA 4` y `ARQ-19`.

---

## R4 · Portada OpenGraph y promoción de calculadoras

- **Decision**: Crear `scripts/build-salario-minimo-cover-hero.mjs` apoyado en `scripts/lib/cover-hero.mjs` (patrón idéntico a `scripts/build-pib-cover-hero.mjs`) para emitir `public/images/blog/salario-minimo-colombia-2027-cover.png` (PNG RGB 1200×630 sin canal alfa, `ARQ-10`), e insertar en el MDX bloques `<Callout>` y enlaces canónicos hacia `/calculadoras/sueldo-vs-inflacion/` (foco principal) y `/calculadoras/cuanto-ganas/` (complemento).
- **Rationale**:
  - Reutiliza el motor SVG + `sharp` ya probado del repositorio sin añadir ninguna dependencia (`ARQ-12`).
  - Conecta directamente el interés informativo sobre el salario mínimo 2027 con la acción personalizada del lector en las dos calculadoras salariales (`PRD-01`, KPI `K4`).
- **Alternatives considered**:
  - Usar `matplotlib`/Python para la portada: descartado porque `ARCHITECTURE.md` §12 identifica los scripts Python de portadas como deuda técnica y `scripts/lib/cover-hero.mjs` con `sharp` es el estándar vigente.
