# Data Model: Análisis del salario mínimo 2027 en Colombia y gráfico comparativo frente a inflación

**Feature**: `009-post-salario-minimo-2027`
**Date**: 2026-12-16

---

## 1. Contratos JSON existentes actualizados (sin cambios de esquema en `types.ts`)

No se modifica ninguna interfaz de `src/lib/observatorio/types.ts`; se agregan los nuevos periodos respetando las invariantes `REGLA 5` (`serie` descendente), `REGLA 6` (`periodo` `"YYYY-MM"`) y `REGLA 7` (`null` explícitos).

### 1.1 `public/data/data_salario_minimo.json` (`SalarioMinimoData`)

- **Nueva fila inicial en `serie`**:
  - `periodo`: `"2027-12"` (formato obligatorio `"YYYY-12"`)
  - `salario_minimo`: `1927746` (entero positivo en COP)
  - `salario_minimo_delta`: `176841` (`1927746 - 1750905`)
  - `salario_minimo_variacion`: `"subio"`
  - `variacion_pct`: `10.1` (porcentaje respecto a 2026)
  - `auxilio_transporte`: `294254` (entero positivo en COP; `+18,13 %`)
  - `total_con_auxilio`: `2222000` (`1927746 + 294254`)
- **Mapas anuales**:
  - `historico["2027"]`: `1927746`
  - `historico_auxilio["2027"]`: `294254`
- **Indicadores actuales (`indicadores`)**:
  - `salario_minimo.actual`: `{ periodo: "2027-12", valor: 1927746, variacion: "subio", delta: 176841 }`
  - `auxilio_transporte.actual`: `{ periodo: "2027-12", valor: 294254, variacion: "subio", delta: 45159 }`
  - `variacion_anual.actual`: `{ periodo: "2027-12", valor: 10.1, variacion: "bajo", delta: -12.9 }`
- **Metadatos (`metadata.cobertura`)**:
  - `ultimo_periodo`: `"2027-12"`
  - `total_registros`: `44`

### 1.2 `public/data/data_inflacion.json` (`ObservatorioData`)

- **Nueva fila inicial en `serie`**:
  - `periodo`: `"2026-11"`
  - `inflacion_anual`: `6.62`, `inflacion_anual_delta`: `0.32`, `inflacion_anual_variacion`: `"subio"`
  - `inflacion_mensual`: `0.37`, `inflacion_mensual_delta`: `0.17`, `inflacion_mensual_variacion`: `"subio"`
  - `tasa_interes`: `12.25`, `tasa_interes_delta`: `0.0`, `tasa_interes_variacion`: `"igual"`
  - `spread`: `5.63`, `spread_delta`: `-0.32`, `spread_variacion`: `"bajo"`
- **Indicadores actuales (`indicadores`)**: sincronizados con la fila `"2026-11"`.
- **Metadatos (`metadata.cobertura`)**:
  - `ultimo_periodo`: `"2026-11"`
  - `total_registros`: `275`

### 1.3 `public/data/presidentes.json` (`Presidente[]`)

- **Nuevo registro al final de `presidentes`**:
  - `id`: `"de-la-espriella"`
  - `nombre`: `"Abelardo de la Espriella"`
  - `partido`: `"Defensores de la Patria"`
  - `inicio`: `"2026-08-07"`
  - `fin`: `"2030-08-07"`
  - `color`: `"#2563eb"`

---

## 2. Entidad derivada en `src/lib/observatorio/derivations.ts`

### `SalarioMinimoInflacionPunto`

| Campo | Tipo | Restricción / Regla |
| --- | --- | --- |
| `anio` | `string` | Año de vigencia `"YYYY"`, ordenado ascendentemente, filtrado por `anio >= String(desdeAnio)` (por defecto `2003`). |
| `anioInflacionRef` | `string` | Año `"YYYY"` de la inflación causada de referencia (`Number(anio) - 1`). |
| `periodoInflacionRef` | `string` | Etiqueta del corte usado para `T - 1` (p. ej. `"dic 2025"`, `"nov 2026"` o `"2002"`). |
| `variacionSmlv` | `number` | Incremento porcentual anual del SMMLV en `anio` (`variacion_pct !== null`). |
| `inflacionCausada` | `number` | Inflación anual de referencia de `T - 1` resuelta desde `ObservatorioData` (`YYYY-12` en `serie` → último mes disponible de `T - 1` en `serie` → `historico[T - 1]`). |
| `brechaRealPp` | `number` | `variacionSmlv - inflacionCausada` redondeado a 2 decimales (en puntos porcentuales). |

---

## 3. Documento de contenido en `src/content/blog/`

### `src/content/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico.mdx`

Validado por el schema Zod de `src/content.config.ts`:
- `titulo`: string descriptivo con palabra clave principal.
- `tituloSeo`: string ≤ 60 caracteres (`ARQ-04`).
- `fecha`: `2026-12-16`.
- `descripcion`: string ≤ 160 caracteres (`ARQ-04`, `content.config.ts`).
- `etiquetas`: `["Salario mínimo", "Inflación", "Colombia", "Economía", "Mercado laboral", "Observatorio de Datos"]`.
- `autor`: `"Frederick Salazar"`.
- `imagen`: `"/images/blog/salario-minimo-colombia-2027-cover.png"` (PNG RGB 1200×630, `ARQ-10`).
- `draft`: `false`.
- `tipo`: `"analisis"`.
- `destacado`: `true`.
- `resumen`: síntesis ejecutiva de 2–3 frases con las cifras principales.
