import { COLORS, baseLayout, extractSerie, lineasReferencia, trazaLinea } from "../charts";
import type { ChartDef } from "./types";

const FUENTE_MINDEFENSA = "Ministerio de Defensa Nacional — Observatorio de Derechos Humanos y Defensa Nacional (datos.gov.co)";
const FUENTE_MINDEFENSA_BM = "Ministerio de Defensa Nacional y Banco Mundial (WDI — Población)";
const FUENTE_CNMH_MINDEFENSA = "CNMH (SIEVCAC) y Ministerio de Defensa Nacional (Observatorio MDN)";

// Escala secuencial oficial de mapas de DESIGN-SYSTEM.md §6.3
const MAP_SEQ_SCALE: [number, string][] = [
  [0.0, "#dbeafe"],
  [0.2, "#93c5fd"],
  [0.4, "#60a5fa"],
  [0.6, "#2563eb"],
  [0.8, "#1d4ed8"],
  [1.0, "#1e3a8a"],
];

export const seguridadTasaHomicidiosMensual: ChartDef = {
  id: "seguridad-tasa-homicidios-mensual",
  titulo: "Tasa anualizada de homicidios (ventana móvil 12 meses)",
  pregunta: "¿Cómo evoluciona la tasa de homicidios por cada 100.000 habitantes descontando la estacionalidad mensual?",
  fuenteTexto: FUENTE_MINDEFENSA_BM,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Evolución mensual de la tasa anualizada móvil de 12 meses de homicidios por cada 100.000 habitantes en Colombia",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const { x, y } = extractSerie(seguridad!.serie, "tasa_homicidios");
    const { shapes, annotations } = lineasReferencia(y, { sufijo: "", decimales: 2 });
    return {
      traces: [
        trazaLinea({
          name: "Tasa de homicidios (12M)",
          x,
          y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Tasa 12M: <b>%{y:.2f}</b> por 100k hab.<extra></extra>",
        }),
      ],
      layout: baseLayout({
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
        shapes,
        annotations,
      }),
    };
  },
};

export const seguridadHomicidiosMensual: ChartDef = {
  id: "seguridad-homicidios-mensual",
  titulo: "Homicidios intencionales por mes",
  pregunta: "¿Cuántas víctimas de homicidio intencional se registran mensualmente en Colombia?",
  fuenteTexto: FUENTE_MINDEFENSA,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Serie mensual de víctimas de homicidio intencional en Colombia desde 2003",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const { x, y } = extractSerie(seguridad!.serie, "homicidios");
    const { shapes, annotations } = lineasReferencia(y, { sufijo: "", decimales: 0 });
    return {
      traces: [
        trazaLinea({
          name: "Homicidios mensuales",
          x,
          y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Homicidios: <b>%{y:,.0f}</b> víctimas<extra></extra>",
        }),
      ],
      layout: baseLayout({
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
        shapes,
        annotations,
      }),
    };
  },
};

export const seguridadSecuestrosMensual: ChartDef = {
  id: "seguridad-secuestros-mensual",
  titulo: "Secuestros mensuales (simple y extorsivo)",
  pregunta: "¿Cuál es el comportamiento mensual del secuestro en Colombia desde 2003?",
  fuenteTexto: FUENTE_MINDEFENSA,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Serie mensual de víctimas de secuestro en Colombia desde 2003",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const { x, y } = extractSerie(seguridad!.serie, "secuestros");
    const { shapes, annotations } = lineasReferencia(y, { sufijo: "", decimales: 0 });
    return {
      traces: [
        trazaLinea({
          name: "Secuestros",
          x,
          y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Secuestros: <b>%{y:,.0f}</b> víctimas<extra></extra>",
        }),
      ],
      layout: baseLayout({
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
        shapes,
        annotations,
      }),
    };
  },
};

export const seguridadExtorsionMensual: ChartDef = {
  id: "seguridad-extorsion-mensual",
  titulo: "Extorsión mensual denunciada",
  pregunta: "¿Cómo ha evolucionado mes a mes el delito de extorsión en Colombia?",
  fuenteTexto: FUENTE_MINDEFENSA,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Serie mensual de casos de extorsión denunciados en Colombia desde 2003",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const { x, y } = extractSerie(seguridad!.serie, "extorsion");
    const { shapes, annotations } = lineasReferencia(y, { sufijo: "", decimales: 0 });
    return {
      traces: [
        trazaLinea({
          name: "Extorsión",
          x,
          y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Extorsión: <b>%{y:,.0f}</b> casos<extra></extra>",
        }),
      ],
      layout: baseLayout({
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
        shapes,
        annotations,
      }),
    };
  },
};

export const seguridadTerrorismoMensual: ChartDef = {
  id: "seguridad-terrorismo-mensual",
  titulo: "Ataques y actos de terrorismo por mes",
  pregunta: "¿Cómo ha fluctuado la frecuencia mensual de actos terroristas en el país?",
  fuenteTexto: FUENTE_MINDEFENSA,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Serie mensual de actos de terrorismo registrados en Colombia desde 2003",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const { x, y } = extractSerie(seguridad!.serie, "terrorismo");
    const { shapes, annotations } = lineasReferencia(y, { sufijo: "", decimales: 0 });
    return {
      traces: [
        trazaLinea({
          name: "Actos de terrorismo",
          x,
          y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Terrorismo: <b>%{y:,.0f}</b> casos<extra></extra>",
        }),
      ],
      layout: baseLayout({
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
        shapes,
        annotations,
      }),
    };
  },
};

export const seguridadMasacresMensual: ChartDef = {
  id: "seguridad-masacres-mensual",
  titulo: "Masacres en Colombia: víctimas y casos mensuales",
  pregunta: "¿Cómo han evolucionado el número de víctimas fatales y los eventos de masacres desde 2003?",
  fuenteTexto: FUENTE_CNMH_MINDEFENSA,
  datasets: ["seguridad"],
  height: 360,
  ariaLabel: "Serie mensual de víctimas y casos de masacres en Colombia desde 2003",
  vistas: ["linea", "barras"],
  build({ seguridad }) {
    const victimas = extractSerie(seguridad!.serie, "masacres_victimas");
    const casos = extractSerie(seguridad!.serie, "masacres_casos");
    return {
      traces: [
        trazaLinea({
          name: "Víctimas en masacres",
          x: victimas.x,
          y: victimas.y,
          color: COLORS.brand,
          hovertemplate: "<b>%{x|%b %Y}</b><br>Víctimas: <b>%{y:,.0f}</b><extra></extra>",
        }),
        {
          name: "Casos (eventos)",
          x: casos.x,
          y: casos.y,
          type: "scatter",
          mode: "lines",
          line: { color: COLORS.externo, width: 2.2 },
          hovertemplate: "<b>%{x|%b %Y}</b><br>Eventos de masacre: <b>%{y:,.0f}</b><extra></extra>",
        },
      ],
      layout: baseLayout({
        showlegend: true,
        legend: {
          orientation: "h",
          yanchor: "bottom",
          y: 1.04,
          xanchor: "left",
          x: 0,
          font: { size: 11 },
          bgcolor: "rgba(0,0,0,0)",
        },
        yaxis: {
          showgrid: true,
          gridcolor: COLORS.grid,
          zeroline: false,
          tickfont: { size: 11, color: COLORS.textMuted },
          ticksuffix: "",
          automargin: true,
        },
      }),
    };
  },
};

type MetricaDepto = "homicidios" | "extorsion" | "terrorismo" | "combates_afectacion" | "secuestros";

const METRICAS_DEPTO: { key: MetricaDepto; label: string; unidad: string }[] = [
  { key: "homicidios", label: "Homicidios", unidad: "víctimas" },
  { key: "extorsion", label: "Extorsión", unidad: "casos" },
  { key: "terrorismo", label: "Terrorismo", unidad: "casos" },
  { key: "combates_afectacion", label: "Combates y F. Pública", unidad: "eventos/afectados" },
  { key: "secuestros", label: "Secuestros", unidad: "víctimas" },
];

export const seguridadMapaDepartamentos: ChartDef = {
  id: "seguridad-mapa-departamentos",
  titulo: "Mapa departamental de seguridad (acumulado últimos 12 meses)",
  pregunta: "Selecciona un indicador para explorar qué departamentos concentran la mayor incidencia en los últimos 12 meses.",
  fuenteTexto: "Ministerio de Defensa Nacional y CNMH · GeoJSON departamentos (DIVIPOLA)",
  datasets: ["seguridad"],
  height: 580,
  ariaLabel: "Mapa coroplético interactivo de Colombia por departamento con indicadores de homicidios, extorsión, terrorismo, combates y secuestros",
  async build({ seguridad }) {
    if (!seguridad) return { traces: [], layout: baseLayout() };
    const geojson = await fetch("/geo/colombia-departamentos.geo.json")
      .then((r) => r.json())
      .catch(() => null);
    if (!geojson || !geojson.features) return { traces: [], layout: baseLayout() };

    const deptoMap = new Map(seguridad.departamentos.items.map((d) => [d.cod_depto, d]));
    const fmt = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

    const computed: Record<
      MetricaDepto,
      { locations: string[]; z: number[]; text: string[]; zmax: number }
    > = {
      homicidios: { locations: [], z: [], text: [], zmax: 1 },
      extorsion: { locations: [], z: [], text: [], zmax: 1 },
      terrorismo: { locations: [], z: [], text: [], zmax: 1 },
      combates_afectacion: { locations: [], z: [], text: [], zmax: 1 },
      secuestros: { locations: [], z: [], text: [], zmax: 1 },
    };

    for (const m of METRICAS_DEPTO) {
      const totalNacional = seguridad.departamentos.items.reduce(
        (acc, item) => acc + (item[m.key] ?? 0),
        0,
      );
      const locations: string[] = [];
      const z: number[] = [];
      const text: string[] = [];

      for (const feat of geojson.features) {
        const cod = String(feat.properties.DPTO || feat.id).padStart(2, "0");
        const item = deptoMap.get(cod);
        if (!item) continue;
        const val = item[m.key] ?? 0;
        const pct = totalNacional > 0 ? ((val / totalNacional) * 100).toFixed(1) : "0.0";
        locations.push(cod);
        z.push(val);
        text.push(
          `<b>${item.nombre_depto}</b><br>` +
          `${m.label} (12M): <b>${fmt.format(val)} ${m.unidad}</b> (${pct}% del total nacional)<br>` +
          `<span style="color:${COLORS.textMuted}">Homicidios: ${fmt.format(item.homicidios ?? 0)} · Extorsión: ${fmt.format(item.extorsion ?? 0)} · Terrorismo: ${fmt.format(item.terrorismo ?? 0)}</span>`,
        );
      }

      computed[m.key] = {
        locations,
        z,
        text,
        zmax: Math.max(...z, 1),
      };
    }

    const defData = computed.homicidios;

    const tabsHtml = METRICAS_DEPTO.map(
      (m, i) =>
        `<button type="button" class="tendencia-tab${i === 0 ? " active" : ""}" data-seg-metrica="${m.key}">${m.label}</button>`,
    ).join("");

    const headerHtml = `
      <div class="tendencia-selector-container">
        <div class="tendencia-tabs" role="tablist" aria-label="Seleccionar indicador de seguridad en el mapa">
          ${tabsHtml}
        </div>
      </div>
      <script id="data-seguridad-mapa-deptos" type="application/json">${JSON.stringify(computed)}</script>
    `;

    const footerHtml = `
      <div class="tendencia-map-footer">
        <span class="tendencia-map-info">* Acumulado móvil de los últimos 12 meses hasta ${seguridad.departamentos.periodo_corte}. Escala secuencial azul: tonos más intensos representan mayor concentración territorial del indicador seleccionado.</span>
      </div>
    `;

    return {
      traces: [
        {
          type: "choroplethmapbox",
          geojson,
          locations: defData.locations,
          z: defData.z,
          featureidkey: "properties.DPTO",
          colorscale: MAP_SEQ_SCALE,
          zmin: 0,
          zmax: defData.zmax,
          showscale: true,
          text: defData.text,
          hoverinfo: "text",
          colorbar: { title: "Casos / Víctimas", tickformat: ",.0f" },
          marker: { line: { width: 0.6, color: "rgba(15, 23, 42, 0.22)" } },
        },
      ],
      layout: baseLayout({
        mapbox: { style: "white-bg", center: { lat: 4.5, lon: -73.3 }, zoom: 4.55 },
        margin: { l: 0, r: 0, t: 0, b: 0 },
        xaxis: { visible: false },
        yaxis: { visible: false },
      }),
      headerHtml,
      footerHtml,
      onMount(target, ctx) {
        const container = target.closest("[data-chart-root]");
        if (!container) return;
        const tabs = container.querySelectorAll<HTMLButtonElement>("[data-seg-metrica]");
        tabs.forEach((tab) => {
          tab.addEventListener("click", () => {
            const metrica = tab.dataset.segMetrica as MetricaDepto;
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            const script = container.querySelector("#data-seguridad-mapa-deptos");
            if (!script) return;
            const allData = JSON.parse(script.textContent || "{}") as typeof computed;
            const mData = allData[metrica];
            if (!mData) return;

            ctx.render([
              {
                type: "choroplethmapbox",
                geojson,
                locations: mData.locations,
                z: mData.z,
                featureidkey: "properties.DPTO",
                colorscale: MAP_SEQ_SCALE,
                zmin: 0,
                zmax: mData.zmax,
                showscale: true,
                text: mData.text,
                hoverinfo: "text",
                colorbar: { title: "Casos / Víctimas", tickformat: ",.0f" },
                marker: { line: { width: 0.6, color: "rgba(15, 23, 42, 0.22)" } },
              },
            ]);
          });
        });
      },
    };
  },
};

export const seguridadRankingDepartamentos: ChartDef = {
  id: "seguridad-ranking-departamentos",
  titulo: "Top 12 departamentos por incidencia (últimos 12 meses)",
  pregunta: "¿Qué departamentos concentran el mayor volumen absoluto del indicador seleccionado?",
  fuenteTexto: FUENTE_MINDEFENSA,
  datasets: ["seguridad"],
  height: 580,
  ariaLabel: "Gráfico de barras horizontales con los 12 departamentos de mayor incidencia por indicador de seguridad en los últimos 12 meses",
  build({ seguridad }) {
    if (!seguridad) return { traces: [], layout: baseLayout() };
    const fmt = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

    const buildTop12 = (key: MetricaDepto, unidad: string) => {
      const sorted = [...seguridad.departamentos.items]
        .sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0))
        .slice(0, 12)
        .reverse();
      return {
        x: sorted.map((d) => d[key] ?? 0),
        y: sorted.map((d) => d.nombre_depto),
        text: sorted.map((d) => fmt.format(d[key] ?? 0)),
        unidad,
      };
    };

    const computed: Record<MetricaDepto, ReturnType<typeof buildTop12>> = {
      homicidios: buildTop12("homicidios", "víctimas"),
      extorsion: buildTop12("extorsion", "casos"),
      terrorismo: buildTop12("terrorismo", "casos"),
      combates_afectacion: buildTop12("combates_afectacion", "eventos/afectados"),
      secuestros: buildTop12("secuestros", "víctimas"),
    };

    const defData = computed.homicidios;

    const tabsHtml = METRICAS_DEPTO.map(
      (m, i) =>
        `<button type="button" class="tendencia-tab${i === 0 ? " active" : ""}" data-seg-rank="${m.key}">${m.label}</button>`,
    ).join("");

    const headerHtml = `
      <div class="tendencia-selector-container">
        <div class="tendencia-tabs" role="tablist" aria-label="Seleccionar indicador para el ranking departamental">
          ${tabsHtml}
        </div>
      </div>
      <script id="data-seguridad-rank-deptos" type="application/json">${JSON.stringify(computed)}</script>
    `;

    const buildTrace = (d: ReturnType<typeof buildTop12>) => ({
      type: "bar",
      orientation: "h",
      x: d.x,
      y: d.y,
      text: d.text,
      textposition: "auto",
      marker: { color: COLORS.brand },
      hovertemplate: `<b>%{y}</b><br>Total (12M): <b>%{x:,.0f} ${d.unidad}</b><extra></extra>`,
    });

    const layout = baseLayout({
      margin: { l: 145, r: 24, t: 16, b: 40 },
      showlegend: false,
      xaxis: {
        type: "linear",
        showgrid: true,
        gridcolor: COLORS.grid,
        tickformat: ",.0f",
        tickfont: { size: 11, color: COLORS.textMuted },
        automargin: true,
      },
      yaxis: {
        type: "category",
        showgrid: false,
        tickfont: { size: 11, color: COLORS.textMuted },
        ticksuffix: "",
        automargin: true,
      },
    });

    return {
      traces: [buildTrace(defData)],
      layout,
      headerHtml,
      onMount(target, ctx) {
        const container = target.closest("[data-chart-root]");
        if (!container) return;
        const tabs = container.querySelectorAll<HTMLButtonElement>("[data-seg-rank]");
        tabs.forEach((tab) => {
          tab.addEventListener("click", () => {
            const metrica = tab.dataset.segRank as MetricaDepto;
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            const script = container.querySelector("#data-seguridad-rank-deptos");
            if (!script) return;
            const allData = JSON.parse(script.textContent || "{}") as typeof computed;
            const mData = allData[metrica];
            if (!mData) return;

            ctx.render([buildTrace(mData)]);
          });
        });
      },
    };
  },
};
