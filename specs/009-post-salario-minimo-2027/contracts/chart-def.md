# Contract: ChartDef `salario-minimo-vs-inflacion`

**Location**: `src/lib/observatorio/chart-defs/historico.ts` (registrado en `src/lib/observatorio/chart-defs/index.ts`)

## Interface Contract

- **`id`**: `"salario-minimo-vs-inflacion"`
- **`titulo`**: `"Salario mínimo vs. inflación causada (2003–2027)"`
- **`pregunta`**: `"Incremento anual del salario mínimo frente a la inflación causada del año anterior desde 2003. La distancia entre ambas curvas muestra cuántos puntos ganó (o cedió) el ajuste frente al costo de vida previo."`
- **`fuenteTexto`**: `"MinTrabajo (decretos y concertación) · DANE — IPC anual (2002–2003: Banco Mundial WDI) · Registraduría"`
- **`datasets`**: `["salario-minimo", "inflacion"]`
- **`height`**: `420`
- **`vistas`**: `["linea", "barras"]` (habilita interruptor obligatorio «Ver en barras» de `UI-08`)
- **`ariaLabel`**: `"Comparación anual entre el incremento porcentual del salario mínimo en Colombia y la inflación causada del año anterior desde 2003 hasta 2027"`

## Visual & Accessibility Guarantees

1. **Colores (`UI-09`, aprobados por el autor)**:
   - Traza 1 (`"Incremento SMMLV"`): `COLORS.brand` (`#2563eb`), `trazaLinea` con marcadores visibles y `customdata` con inflación de referencia, brecha en `pp` y presidente de la vigencia.
   - Traza 2 (`"Inflación causada (año previo)"`): `COLORS.inflacion` (`#dc2626`), línea de `2.2px` con relleno tenue o trazo punteado/sólido diferenciable y leyenda activa (`showlegend: true`, `UI-12`).
2. **Líneas de referencia (`UI-10`)**:
   - Generadas exclusivamente con `lineasReferencia()` (`promedio: true`, `maximo: false`, `minimo: false`, `extra: [META_BANREP]`, `sufijo: "%"`, `decimales: 1`), con etiquetas alineadas a la izquierda (`x: 0`, `xanchor: "left"`).
3. **Datos en tiempo de ejecución (`REGLA 1`, `REGLA 2`, `REGLA 8`)**:
   - Cero cifras hardcodeadas en TypeScript; lectura exclusiva vía `loadDatasets(["salario-minimo", "inflacion"])` y `getPresidentesClient()`.
