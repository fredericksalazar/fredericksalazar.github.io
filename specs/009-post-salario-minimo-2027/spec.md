# Feature Specification: Análisis del salario mínimo 2027 en Colombia, gráfico comparativo frente a inflación y promoción de calculadoras salariales

**Feature Directory**: `specs/009-post-salario-minimo-2027`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Acaba de informase de ultima hora el aumento del salario minimo para colombia de 2027, https://www.elespectador.com/economia/elsalario-minimo-tendra-un-incremento-de-101-en-2027/ el objetivo es escribir un post en el blog sobre el salario minimo y el acuerdo alcanzado ayer, ademas integrar un analisis del salario minimo desde el gobierno de alvaro uribe, como ha crecido el salario a nivel nominal su variacion porcentual, compararlo contra la inflación y dentro del blog promocionar el uso de la calculadora de salario. arma el post"

---

## Contexto de producto *(Constitution Check G1)*

| Campo | Valor |
| --- | --- |
| **Objetivos** | **O1 · Autoridad** (publicar análisis técnico riguroso y oportuno en las primeras 24 horas tras la concertación del salario mínimo 2027 con series históricas verificables desde 2003) y **O2 · Monetización** (atraer tráfico orgánico de alta intención y dirigirlo al ecosistema interactivo del Observatorio y al perfil profesional del autor). |
| **Pilares** | **P4 · Blog (content marketing y SEO)** (cluster principal: *Colombia en datos*) y **P3 · Observatorio de Datos de Colombia** (actualización de contratos de datos, nuevo gráfico interactivo reutilizable y embudo hacia las calculadoras ciudadanas). |
| **KPIs** | **K1 · Impresiones orgánicas**, **K3 · Tráfico orgánico**, **K4 · Conversiones** (clics hacia las calculadoras salariales y dashboards del Observatorio) y **K6 · Frescura del Observatorio** (vigencia 2027 del salario mínimo e IPC de noviembre de 2026 actualizados). |
| **Principios de producto** | **PRD-01** (camino claro entre blog, calculadoras y Observatorio), **PRD-02** (credibilidad con fuentes oficiales: MinTrabajo, DANE, BanRep), **PRD-03** (contenido de valor, tablas y JSON-LD FAQ en el HTML inicial), **PRD-04** (identidad visual en tema claro y oscuro), **PRD-05** (fuente, corte y metodología explícitos), **PRD-06** (neutralidad analítica entre gobiernos). |
| **Decisiones del autor** | 1) Actualización verificada de `public/data/` con cifras oficiales publicadas ante rezago de las fuentes upstream del pipeline; 2) Nuevo `ChartDef` reutilizable comparando variación del SMMLV (%) vs. inflación (%) con **azul de marca (`#2563eb`)** para SMMLV y **rojo semántico (`#dc2626`)** para inflación; 3) Promoción integrada de ambas calculadoras salariales (`sueldo-vs-inflacion` como foco principal y `cuanto-ganas` como complemento). |

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lectura del acuerdo del salario mínimo 2027 y evolución histórica desde 2003 (Priority: P1)

Como ciudadano, periodista o analista que busca entender el aumento del salario mínimo de Colombia para 2027 recién acordado el 15 de diciembre de 2026, quiero leer un artículo claro, neutral y respaldado por datos oficiales que explique las cifras exactas del acuerdo (básico, auxilio de transporte, total devengado e implicaciones) y compare cómo ha evolucionado el salario mínimo nominal, porcentual y por gobierno desde el primer mandato de Álvaro Uribe (vigencia 2003) hasta 2027, para dimensionar el ajuste en perspectiva histórica sin sesgos políticos.

**Why this priority**: Es la propuesta central de valor editorial y SEO que responde a la coyuntura noticiosa inmediata y posiciona la autoridad técnica del autor.

**Independent Test**: Abrir la ruta del nuevo artículo en `/blog/salario-minimo-colombia-2027-acuerdo-analisis-historico/` y comprobar que muestra las cifras oficiales de 2027, tablas comparativas por año y por gobierno (2003–2027), portada OpenGraph 1200×630, preguntas frecuentes estructuradas (`FAQPage`) y fuentes oficiales citadas.

**Acceptance Scenarios**:

1. **Given** un lector que ingresa al artículo sobre el salario mínimo 2027, **When** revisa el resumen y la sección del acuerdo del 15 de diciembre de 2026, **Then** encuentra el incremento del 10,10 % en el básico (\$1.750.905 a \$1.927.746, +\$176.841), el alza del 18,13 % en el auxilio de transporte (\$249.095 a \$294.254, +\$45.159), el total mensual con auxilio (\$2.222.000, +11,10 %) y el contexto de retorno a la concertación tripartita tras tres años por decreto (2024–2026).
2. **Given** un lector interesado en la perspectiva histórica por gobiernos, **When** consulta el análisis desde el gobierno de Álvaro Uribe hasta 2027, **Then** visualiza los gráficos históricos nominales y porcentuales junto con el balance comparativo neutral de los cinco periodos presidenciales (Uribe 2003–2010, Santos 2011–2018, Duque 2019–2022, Petro 2023–2026 y De la Espriella 2027), incluyendo crecimiento nominal acumulado, variación promedio, inflación de referencia, ganancia real en puntos porcentuales y modalidad de fijación (acuerdo vs. decreto).

---

### User Story 2 - Exploración visual interactiva del salario mínimo frente a la inflación (Priority: P2)

Como visitante del blog o del Observatorio, quiero interactuar con un gráfico en tarjeta que compare año a año la variación porcentual del salario mínimo frente a la inflación causada de referencia desde 2003 hasta 2027 —pudiendo alternar entre vista de línea y de barras, activar color por presidente e inspeccionar la brecha real en puntos porcentuales en cada vigencia— en tema claro y oscuro.

**Why this priority**: Materializa la promesa de "demostrar con sistemas vivos" del Observatorio mediante una pieza reutilizable en cualquier página del sitio, cumpliendo las reglas visuales y de accesibilidad del sistema de diseño.

**Independent Test**: Cargar el artículo (y opcionalmente el dashboard de empleo si se referencia) en navegador en tema claro y oscuro, verificar que el gráfico comparativo descarga sus datos de los datasets públicos sin cifras incrustadas, pinta SMMLV en azul de marca y la inflación en rojo semántico, muestra leyenda, etiquetas de líneas de referencia a la izquierda y permite conmutar el interruptor «Ver en barras».

**Acceptance Scenarios**:

1. **Given** los datasets públicos actualizados con el salario mínimo 2027 y el IPC de noviembre de 2026 (6,62 %), **When** el gráfico comparativo se renderiza en cliente, **Then** traza la serie de incremento anual del SMMLV (%) en azul `#2563eb` y la inflación causada del año previo (%) en rojo `#dc2626` para el tramo 2003–2027, mostrando en el tooltip ambos valores, la brecha en puntos porcentuales y el presidente que fijó la vigencia.
2. **Given** el gráfico comparativo en pantalla, **When** el visitante activa el interruptor «Ver en barras» o cambia entre tema claro y oscuro en el sidebar, **Then** las dos series pasan a barras agrupadas lado a lado y los textos, ejes y fondos mantienen contraste legible sin errores en consola.

---

### User Story 3 - Conversión hacia las calculadoras salariales del Observatorio (Priority: P3)

Como trabajador o empleador que lee el análisis del salario mínimo 2027 y se pregunta cómo ha cambiado el poder adquisitivo de su propio ingreso o en qué lugar de la distribución salarial de Colombia queda frente al nuevo mínimo, quiero encontrar llamados a la acción claros y contextualizados dentro del artículo que me lleven directamente a las calculadoras ciudadanas del sitio.

**Why this priority**: Cierra el embudo de producto entre P4 (Blog) y P3 (Calculadoras del Observatorio), elevando la interacción y retención de las audiencias ciudadanas y profesionales (KPI K4).

**Independent Test**: Verificar en el artículo renderizado y en el verificador de enlaces del build que existen llamados destacados y enlaces internos válidos (con barra final `/`) hacia `/calculadoras/sueldo-vs-inflacion/`, `/calculadoras/cuanto-ganas/`, `/calculadoras/` y `/observatorio/empleo/`, y que ambas calculadoras reflejan automáticamente los datasets actualizados.

**Acceptance Scenarios**:

1. **Given** un lector en la sección sobre inflación y poder adquisitivo del artículo, **When** llega al bloque práctico para evaluar su bolsillo, **Then** encuentra un llamado destacado hacia la calculadora «Sueldo vs. inflación» (`/calculadoras/sueldo-vs-inflacion/`) explicando cómo comprobar cuánto poder de compra ganó o perdió su salario desde cualquier año y a cuántos salarios mínimos equivalía y equivale hoy.
2. **Given** un lector que desea ubicarse frente al resto de ocupados del país, **When** consulta el bloque complementario de distribución salarial, **Then** dispone de un enlace directo a «¿Ganas bien? Compárate con Colombia» (`/calculadoras/cuanto-ganas/`) para conocer su percentil nacional GEIH y clase social según el DANE.

---

### Edge Cases

- **Año en curso sin cierre de diciembre para la inflación de referencia de 2027**: El acuerdo salarial de 2027 se firma el 15 de diciembre de 2026 con el dato oficial del IPC interanual a noviembre de 2026 (6,62 %), pues el DANE publica diciembre en enero de 2027. La derivación de inflación causada de referencia debe usar diciembre (`YYYY-12`) para años cerrados (2004–2025), el último corte mensual disponible en `serie` cuando diciembre aún no existe (noviembre de 2026: 6,62 % para la vigencia 2027) y el histórico anual (`historico`) para los años previos al inicio de la serie mensual (2002–2003), explicando con transparencia esta convención metodológica.
- **Atribución presidencial por vigencia salarial**: El salario mínimo del año `T` se acuerda o decreta en diciembre de `T - 1` bajo el presidente en ejercicio en ese momento (que coincide con quien gobernó hasta el 7 de agosto en años de transición: 2002 Pastrana, 2003–2010 Uribe, 2011–2018 Santos, 2019–2022 Duque, 2023–2026 Petro, 2027 De la Espriella). El catálogo `presidentes.json` debe incluir el periodo presidencial iniciado el 7 de agosto de 2026 para que el año `2027` no aparezca como `"Sin datos"` al colorear o consultar tooltips.
- **Consistencia transversal al actualizar datasets compartidos**: Al incorporar `2027-12` en `data_salario_minimo.json` y `2026-11` en `data_inflacion.json`, la portada del Observatorio (`/observatorio/`), el dashboard de empleo (`/observatorio/empleo/`) y la calculadora `sueldo-vs-inflacion` pasan a leer automáticamente el último registro; todos deben seguir compilando y funcionando sin errores ni regresiones.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Los datasets públicos `public/data/data_salario_minimo.json`, `public/data/data_inflacion.json` y `public/data/presidentes.json` DEBEN actualizarse respetando estrictamente sus contratos vigentes (`serie` descendente, `periodo` `"YYYY-MM"`, indicadores actuales, históricos, metadatos de cobertura y fecha de actualización) para reflejar el acuerdo oficial del salario mínimo 2027 (\$1.927.746 básico, +10,10 %; auxilio \$294.254, +18,13 %; total \$2.222.000), el IPC oficial del DANE a noviembre de 2026 (6,62 % anual, 0,37 % mensual, TPM BanRep 12,25 %, spread 5,63 pp) y el periodo presidencial 2026–2030.
- **FR-002**: El módulo de derivaciones puras del Observatorio DEBE exponer una función reutilizable que cruce por año de vigencia (desde 2003 en adelante) la variación porcentual del salario mínimo con la inflación causada del año inmediatamente anterior (`T - 1`) y calcule la brecha real en puntos porcentuales sin incrustar literales numéricos.
- **FR-003**: El registro central de gráficos del Observatorio DEBE incorporar un nuevo gráfico reutilizable (`salario-minimo-vs-inflacion`) presentado en tarjeta, con interruptor «Ver en barras», leyenda visible, etiquetas de referencia alineadas a la izquierda, `ariaLabel` descriptivo, serie de variación del SMMLV en azul de marca (`#2563eb`) y serie de inflación causada en rojo semántico (`#dc2626`).
- **FR-004**: El sistema DEBE contar con un script reproducible de generación de portada que produzca la imagen OpenGraph del artículo en formato PNG RGB sin canal alfa de 1200×630 píxeles con la estética blueprint del Observatorio y cifras sincronizadas desde `public/data/data_salario_minimo.json`.
- **FR-005**: Se DEBE publicar un nuevo artículo de análisis en `src/content/blog/` en español de Colombia (`es-CO`) con frontmatter completo validado por el esquema de contenido (`titulo`, `tituloSeo` ≤ 60 caracteres, `fecha`, `descripcion` ≤ 160 caracteres, `etiquetas` del cluster *Colombia en datos*, `imagen` PNG 1200×630, `tipo: "analisis"`, `destacado: true`, `resumen`).
- **FR-006**: El artículo DEBE cubrir con rigor y neutralidad política: (a) el detalle del acuerdo tripartito alcanzado el 15 de diciembre de 2026 para 2027 (básico, auxilio, total, inflación a noviembre de 2026 de 6,62 %, PTF del DANE de 0,15 %, salario integral e implicaciones tras tres años de decretos); (b) la evolución nominal y porcentual del salario mínimo desde el gobierno de Álvaro Uribe (2003–2027); y (c) la comparación frente a la inflación y el balance sintético por gobierno (Uribe, Santos, Duque, Petro y De la Espriella).
- **FR-007**: El artículo DEBE integrar un único cargador de gráficos y renderizar en tarjeta los gráficos interactivos del Observatorio (`salario-minimo-historico`, `salario-minimo-variacion` y el nuevo `salario-minimo-vs-inflacion`), sin imágenes estáticas sustitutivas ni datos hardcodeados en componentes.
- **FR-008**: El artículo DEBE promocionar de manera destacada y contextualizada el uso de la calculadora «Sueldo vs. inflación» (`/calculadoras/sueldo-vs-inflacion/`) como herramienta principal para medir el poder adquisitivo personal, e integrar como complemento la calculadora «¿Cuánto ganas frente al país?» (`/calculadoras/cuanto-ganas/`), además de enlazar al Observatorio (`/observatorio/` y `/observatorio/empleo/`).
- **FR-009**: El artículo DEBE incluir datos estructurados de preguntas frecuentes (`FaqSchema`) alineados con las consultas reales de búsqueda sobre el salario mínimo 2027 en Colombia, así como una sección explícita de fuentes oficiales y metodología.
- **FR-010**: Todos los enlaces internos DEBEN respetar las rutas canónicas con barra final (`trailingSlash: 'always'`) y el sitio completo DEBE superar la verificación de tipos y la compilación estática con cero errores.

### Key Entities

- **Vigencia de Salario Mínimo (`SalarioMinimoSerieFila`)**: Registro anual del SMMLV identificado por periodo (`"YYYY-12"`), monto básico en COP corrientes, diferencia absoluta respecto al año previo, variación porcentual anual, auxilio de transporte y total devengado con auxilio.
- **Comparativo Anual SMMLV vs. Inflación**: Estructura derivada por año de vigencia (2003–2027) que relaciona el incremento porcentual del SMMLV del año `T`, la inflación anual causada de referencia del año `T - 1`, la diferencia en puntos porcentuales y el presidente correspondiente.
- **Artículo Editorial de Análisis**: Documento MDX indexable con metadatos SEO, resumen ejecutivo, preguntas frecuentes estructuradas, gráficos interactivos reutilizados del Observatorio, tablas comparativas por gobierno y llamados a la acción hacia las calculadoras salariales.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100 % de coincidencia numérica entre las cifras del artículo, la portada OpenGraph y los datasets publicados en `public/data/data_salario_minimo.json` y `public/data/data_inflacion.json`.
- **SC-002**: El gráfico nuevo `salario-minimo-vs-inflacion` y los gráficos reutilizados (`salario-minimo-historico`, `salario-minimo-variacion`) cargan en estado listo sin errores de consola y mantienen contraste legible tanto en tema claro como en tema oscuro, incluyendo la conmutación Línea ↔ Barras.
- **SC-003**: Cero errores nuevos en la verificación estricta de tipos y cero errores en el build de producción (incluyendo 100 % de enlaces internos válidos verificados automáticamente).
- **SC-004**: La portada generada cumple dimensiones exactas de 1200×630 píxeles en formato PNG RGB de 3 canales (sin transparencia) para previsualización correcta en redes sociales y mensajería.
- **SC-005**: El artículo incluye al menos 5 preguntas frecuentes estructuradas en JSON-LD y enlaces funcionales hacia las dos calculadoras salariales y el dashboard de empleo del Observatorio.

---

## Assumptions

- Ante la falta temporal de actualización automática en las fuentes upstream consultadas por `odc-data-pipeline` (el acuerdo se anunció la noche del 15 de diciembre de 2026), el autor autorizó actualizar directamente los contratos en `public/data/` con las cifras oficiales verificadas del Ministerio del Trabajo, DANE y Banco de la República; cuando `odc-data-pipeline` incorpore la fila 2027 en su fuente upstream, la guarda de no regresión (`ARQ-18`) preservará la cobertura hasta `2027-12`.
- Para los años 2005–2026 la inflación causada del año previo (`T - 1`, es decir 2004–2025) corresponde a la variación anual del IPC del DANE al cierre de diciembre (`YYYY-12` en `data_inflacion.json`); para la vigencia 2027 (`T - 1 = 2026`) corresponde al último corte interanual publicado por el DANE al momento de la mesa de concertación (`2026-11`: 6,62 %); y para las vigencias 2003 y 2004 (`T - 1 = 2002` y `2003`, previos al inicio de la serie mensual en `data_inflacion.json`) se toma la serie anual `historico` del mismo dataset, documentando la metodología en el gráfico y en el artículo.
- La administración de Git (ramas, commits y push) permanece exclusivamente a cargo del autor conforme a `ARQ-17`.
