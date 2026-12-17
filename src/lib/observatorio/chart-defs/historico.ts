import { COLORS, baseLayout, lineasReferencia, META_BANREP } from "../charts";
import { recordByYear, salarioMinimoInflacionJoin } from "../derivations";
import {
  getPresidentesClient,
  colorsForYears,
  presidentesEnLeyenda,
  presidenteForYear,
} from "../presidentes-client";
import type { ChartDef, ChartBuildResult } from "./types";
import { bindColorPresidente, presLeyendaHtml, presToggleHtml } from "./color-presidente";

const COLOR_BASE = COLORS.brand;

interface HistoricoOptions {
  historico: Record<string, number>;
  name: string;
  hoverSuffix: string;
  hoverDecimals?: number;
  /** Si es true, el hover agrupa miles (`%{y:,.0f}`) — para valores COP grandes. */
  hoverThousands?: boolean;
  yaxisTickSuffix?: string;
  /** Líneas estadísticas de la serie (Máx, Mín, Prom). Default: ninguna. */
  referencias?: { maximo?: boolean; minimo?: boolean; promedio?: boolean };
  metaBanrep?: boolean;
  /** Si es false, no se renderiza el toggle ni la leyenda: barras de un solo color. Default: true. */
  presidenteToggle?: boolean;
}

async function buildHistorico(
  chartId: string,
  opts: HistoricoOptions,
): Promise<ChartBuildResult> {
  const presidentes = await getPresidentesClient();
  const showToggle = opts.presidenteToggle ?? true;
  const years = Object.keys(opts.historico).sort();
  const valores = years.map((y) => opts.historico[y]);
  const colorsPorPresidente = colorsForYears(years, presidentes, COLOR_BASE);
  const customdata = years.map((y) => {
    const p = presidenteForYear(parseInt(y, 10), presidentes);
    return [p?.nombre ?? "Sin datos", p?.partido ?? "—"];
  });

  const dec = opts.hoverDecimals ?? 2;
  const yFormat = opts.hoverThousands ? ",.0f" : `.${dec}f`;
  // Arranca siempre en el color por defecto: el visitante decide si colorear por presidente.
  const traza = (conPresidente: boolean) => ({
    type: "bar", x: years, y: valores,
    marker: {
      color: conPresidente ? colorsPorPresidente : COLOR_BASE,
      line: { color: "rgba(0,0,0,0.08)", width: 0.5 },
    },
    customdata, name: opts.name,
    hovertemplate:
      `<b>%{x}</b><br>${opts.name}: <b>%{y:${yFormat}}${opts.hoverSuffix}</b><br>` +
      "Presidente: %{customdata[0]}<br>" +
      "<span style='color:" + COLORS.textMuted + "'>%{customdata[1]}</span><extra></extra>",
  });

  // Referencias con el generador único (UI-10): Máx, Mín, Prom y meta BanRep.
  const { shapes, annotations } = lineasReferencia(valores, {
    maximo: opts.referencias?.maximo ?? false,
    minimo: opts.referencias?.minimo ?? false,
    promedio: opts.referencias?.promedio ?? false,
    sufijo: opts.yaxisTickSuffix ?? "%",
    decimales: 2,
    extra: opts.metaBanrep ? [META_BANREP] : [],
  });

  const layout = baseLayout({
    margin: { l: 48, r: 24, t: 16, b: 40 },
    showlegend: false, hovermode: "x",
    yaxis: {
      showgrid: true, gridcolor: COLORS.grid, zeroline: false,
      tickfont: { size: 11, color: COLORS.textMuted },
      ticksuffix: opts.yaxisTickSuffix ?? "%", automargin: true,
    },
    ...(shapes.length ? { shapes } : {}),
    ...(annotations.length ? { annotations } : {}),
  });

  if (!showToggle) return { traces: [traza(false)], layout };
  const leyenda = presidentesEnLeyenda(years, presidentes);
  return {
    traces: [traza(false)], layout,
    headerHtml: presToggleHtml(chartId),
    footerHtml: presLeyendaHtml(chartId, leyenda),
    onMount: (target, ctx) => bindColorPresidente({ target, ctx, prefix: chartId, traza }),
  };
}

export const inflacionHistorica: ChartDef = {
  id: "inflacion-historica",
  titulo: "Inflación histórica de Colombia",
  pregunta: "Inflación anual promedio desde 1960 según datos del Banco Mundial. Activa «Color por presidente» para ver quién gobernó la mayor parte de cada año.",
  fuenteTexto: "Banco Mundial — World Development Indicators (último año: cálculo propio con IPC del DANE) · Presidentes: Registraduría Nacional",
  datasets: ["inflacion"],
  height: 420,
  ariaLabel: "Inflación anual histórica de Colombia desde 1960 con opción de color por presidente",
  build({ inflacion }) {
    return buildHistorico("inflacion-historica", {
      historico: inflacion!.historico,
      name: "Inflación",
      hoverSuffix: "%",
      referencias: { maximo: true, minimo: true, promedio: true },
      metaBanrep: true,
    });
  },
};

export const pibHistorico: ChartDef = {
  id: "pib-historico",
  titulo: "PIB histórico de Colombia",
  pregunta: "Producto Interno Bruto en miles de millones de USD desde 1960. Activa «Color por presidente» para ver quién gobernaba cada año.",
  fuenteTexto: "Banco Mundial — WDI · Presidentes: Registraduría Nacional",
  datasets: ["pib"],
  height: 420,
  ariaLabel: "PIB histórico de Colombia con opción de color por presidente",
  build({ pib }) {
    return buildHistorico("pib-historico", {
      historico: pib!.historico,
      name: "PIB",
      hoverSuffix: " mil M USD",
      hoverDecimals: 1,
      yaxisTickSuffix: "",
    });
  },
};

export const desempleoHistorico: ChartDef = {
  id: "desempleo-historico",
  titulo: "Desempleo histórico de Colombia",
  pregunta: "Tasa de desempleo anual desde 1991 según Banco Mundial (OIT). Activa «Color por presidente» para ver quién gobernó la mayor parte de cada año.",
  fuenteTexto: "Banco Mundial — World Development Indicators · Presidentes: Registraduría Nacional",
  datasets: ["empleo"],
  height: 420,
  ariaLabel: "Tasa de desempleo histórica de Colombia desde 1991 con opción de color por presidente",
  build({ empleo }) {
    return buildHistorico("desempleo-historico", {
      historico: empleo!.historico,
      name: "Desempleo",
      hoverSuffix: "%",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const salarioMinimoHistorico: ChartDef = {
  id: "salario-minimo-historico",
  titulo: "Salario mínimo histórico de Colombia",
  pregunta: "Salario mínimo mensual legal vigente (SMMLV) en pesos corrientes desde 1984, año en que se unificó para todos los sectores. Activa «Color por presidente» para ver quién lo decretó.",
  fuenteTexto: "Ministerio del Trabajo — decretos anuales · Presidentes: Registraduría Nacional",
  datasets: ["salario-minimo"],
  height: 420,
  ariaLabel: "Salario mínimo mensual de Colombia desde 1984 en pesos corrientes, con opción de color por presidente",
  build({ "salario-minimo": smlv }) {
    return buildHistorico("salario-minimo-historico", {
      historico: smlv!.historico,
      name: "Salario mínimo",
      hoverSuffix: " COP",
      hoverThousands: true,
      yaxisTickSuffix: "",
    });
  },
};

export const salarioMinimoVariacion: ChartDef = {
  id: "salario-minimo-variacion",
  titulo: "Variación porcentual del salario mínimo",
  pregunta: "Incremento porcentual decretado cada año frente al anterior. Se muestra como línea por defecto; activa «Ver en barras» y luego «Color por presidente» para ver quién lo decretó.",
  fuenteTexto: "Ministerio del Trabajo — decretos anuales · Presidentes: Registraduría Nacional",
  datasets: ["salario-minimo"],
  height: 420,
  ariaLabel: "Variación porcentual anual del salario mínimo en Colombia desde 1985",
  vistas: ["linea", "barras"],
  async build({ "salario-minimo": smlv }) {
    const presidentes = await getPresidentesClient();

    const variacionMap: Record<string, number> = {};
    smlv!.serie.forEach((row) => {
      const y = row.periodo.split("-")[0];
      if (row.variacion_pct !== null) {
        variacionMap[y] = row.variacion_pct;
      }
    });

    const sortedYears = Object.keys(variacionMap).sort();
    const sortedValores = sortedYears.map((y) => variacionMap[y]);

    const colorsPorPresidente = colorsForYears(sortedYears, presidentes, COLOR_BASE);
    const customdata = sortedYears.map((y) => {
      const p = presidenteForYear(parseInt(y, 10), presidentes);
      return [p?.nombre ?? "Sin datos", p?.partido ?? "—"];
    });

    // Una sola traza: en vista de barras, aVista toma `marker.color` por punto
    // (colores por presidente) o el color de la línea.
    const traza = (conPresidente: boolean) => ({
      type: "scatter",
      mode: "lines+markers",
      x: sortedYears,
      y: sortedValores,
      line: { color: COLOR_BASE, width: 2 },
      marker: { color: conPresidente ? colorsPorPresidente : COLOR_BASE, size: 6 },
      customdata,
      name: "Variación",
      hovertemplate:
        `<b>%{x}</b><br>Variación: <b>%{y:.2f}%</b><br>` +
        "Presidente: %{customdata[0]}<br>" +
        "<span style='color:" + COLORS.textMuted + "'>%{customdata[1]}</span><extra></extra>",
    });

    const layout = baseLayout({
      margin: { l: 48, r: 24, t: 16, b: 40 },
      showlegend: false,
      hovermode: "x",
      yaxis: {
        showgrid: true,
        gridcolor: COLORS.grid,
        zeroline: false,
        tickfont: { size: 11, color: COLORS.textMuted },
        ticksuffix: "%",
        automargin: true,
      },
    });

    const leyenda = presidentesEnLeyenda(sortedYears, presidentes);

    return {
      traces: [traza(false)],
      layout,
      headerHtml: presToggleHtml("smv", true),
      footerHtml: presLeyendaHtml("smv", leyenda),
      onMount: (target, ctx) => bindColorPresidente({ target, ctx, prefix: "smv", traza, soloEnBarras: true }),
    };
  },
};

export const salarioMinimoVsInflacion: ChartDef = {
  id: "salario-minimo-vs-inflacion",
  titulo: "Salario mínimo vs. inflación causada (2003–2027)",
  pregunta: "Incremento anual del salario mínimo frente a la inflación causada del año anterior desde 2003. La distancia entre ambas series muestra cuántos puntos ganó (o cedió) el ajuste frente al costo de vida previo.",
  fuenteTexto: "MinTrabajo (decretos y concertación) · DANE — IPC anual (2002–2003: Banco Mundial WDI) · Registraduría",
  datasets: ["salario-minimo", "inflacion"],
  height: 420,
  ariaLabel: "Comparación anual entre el incremento porcentual del salario mínimo en Colombia y la inflación causada del año anterior desde 2003 hasta 2027",
  vistas: ["linea", "barras"],
  async build({ "salario-minimo": smlv, inflacion }) {
    const presidentes = await getPresidentesClient();
    const puntos = salarioMinimoInflacionJoin(smlv!, inflacion!, 2003);

    const anios = puntos.map((p) => p.anio);
    const smValores = puntos.map((p) => p.variacionSmlv);
    const infValores = puntos.map((p) => p.inflacionCausada);

    const fmtPp = (v: number) => `${v >= 0 ? "+" : ""}${v.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} pp`;
    const customSm = puntos.map((p) => {
      const pres = presidenteForYear(parseInt(p.anio, 10), presidentes);
      return [
        fmtPp(p.brechaRealPp),
        p.periodoInflacionRef,
        pres?.nombre ?? "Sin datos",
        pres?.partido ?? "—",
      ];
    });
    const customInf = puntos.map((p) => [p.periodoInflacionRef]);

    const { shapes, annotations } = lineasReferencia(smValores, {
      maximo: false,
      minimo: false,
      promedio: true,
      sufijo: "%",
      decimales: 1,
      extra: [META_BANREP],
    });

    const traces = [
      {
        type: "scatter",
        mode: "lines+markers",
        name: "Incremento SMMLV",
        x: anios,
        y: smValores,
        line: { color: COLORS.brand, width: 2.2 },
        marker: { color: COLORS.brand, size: 6 },
        fill: "tozeroy",
        fillcolor: "rgba(37, 99, 235, 0.06)",
        customdata: customSm,
        hovertemplate:
          "<b>Vigencia %{x}</b><br>" +
          "Incremento SMMLV: <b>%{y:.2f}%</b><br>" +
          "Brecha vs. inflación (%{customdata[1]}): <b>%{customdata[0]}</b><br>" +
          "Presidente: %{customdata[2]}<br>" +
          "<span style='color:" + COLORS.textMuted + "'>%{customdata[3]}</span><extra></extra>",
      },
      {
        type: "scatter",
        mode: "lines+markers",
        name: "Inflación causada (año previo)",
        x: anios,
        y: infValores,
        line: { color: COLORS.inflacion, width: 2.2, dash: "dash" },
        marker: { color: COLORS.inflacion, size: 5 },
        customdata: customInf,
        hovertemplate:
          "<b>Vigencia %{x}</b><br>" +
          "Inflación causada (%{customdata[0]}): <b>%{y:.2f}%</b><extra></extra>",
      },
    ];

    const layout = baseLayout({
      margin: { l: 48, r: 24, t: 36, b: 40 },
      showlegend: true,
      legend: {
        orientation: "h",
        yanchor: "bottom",
        y: 1.03,
        xanchor: "left",
        x: 0,
        font: { size: 11 },
        bgcolor: "rgba(0,0,0,0)",
      },
      hovermode: "x unified",
      xaxis: {
        type: "category",
        tickmode: "array",
        tickvals: anios.filter((a, i) => i === 0 || i === anios.length - 1 || (parseInt(a, 10) - 2003) % 4 === 0),
        showgrid: false,
        showline: true,
        linecolor: COLORS.border,
        tickfont: { size: 11, color: COLORS.textMuted },
        automargin: true,
      },
      yaxis: {
        showgrid: true,
        gridcolor: COLORS.grid,
        zeroline: false,
        tickfont: { size: 11, color: COLORS.textMuted },
        ticksuffix: "%",
        automargin: true,
      },
      ...(shapes.length ? { shapes } : {}),
      ...(annotations.length ? { annotations } : {}),
    });

    return { traces, layout };
  },
};

export const poblacionHistorica: ChartDef = {
  id: "poblacion-historica",
  titulo: "Población histórica de Colombia",
  pregunta: "Población total anual desde 1960. Activa «Color por presidente» para ver quién gobernaba cada año.",
  fuenteTexto: "Banco Mundial — World Development Indicators · Presidentes: Registraduría Nacional",
  datasets: ["demografia"],
  height: 420,
  ariaLabel: "Población total histórica de Colombia desde 1960 con opción de color por presidente",
  build({ demografia }) {
    return buildHistorico("poblacion-historica", {
      historico: demografia!.historico,
      name: "Población",
      hoverSuffix: " hab.",
      hoverDecimals: 0,
      yaxisTickSuffix: "",
    });
  },
};

export const importacionesHistorica: ChartDef = {
  id: "comercio-impo",
  titulo: "Importaciones (% del PIB)",
  pregunta: "Importaciones como % del PIB desde 1960. Activa «Color por presidente» para ver quién gobernó la mayor parte de cada año.",
  fuenteTexto: "Banco Mundial — World Development Indicators · Presidentes: Registraduría Nacional",
  datasets: ["comercio"],
  height: 420,
  ariaLabel: "Importaciones de Colombia como porcentaje del PIB desde 1960, con opción de color por presidente",
  build({ comercio }) {
    return buildHistorico("comercio-impo", {
      historico: recordByYear(comercio!.serie, (r) => r.importaciones ?? null),
      name: "Importaciones",
      hoverSuffix: "% PIB",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const pibPerCapitaHistorico: ChartDef = {
  id: "pib-percapita",
  titulo: "PIB per cápita",
  pregunta: "PIB por habitante en USD desde 1960. Pasó de $258 en 1960 a $8,562 en 2025. Activa «Color por presidente» para ver quién gobernaba cada año.",
  fuenteTexto: "Banco Mundial — WDI · Presidentes: Registraduría Nacional",
  datasets: ["pib"],
  height: 420,
  ariaLabel: "PIB per cápita de Colombia desde 1960, con opción de color por presidente",
  build({ pib }) {
    return buildHistorico("pib-percapita", {
      historico: recordByYear(pib!.serie, (r) => r.pib_percapita ?? null),
      name: "PIB per cápita",
      hoverSuffix: " USD",
      hoverDecimals: 0,
      yaxisTickSuffix: "",
    });
  },
};

export const comercioHistorico: ChartDef = {
  id: "comercio-historico",
  titulo: "Comercio exterior histórico",
  pregunta: "Exportaciones como % del PIB desde 1960. Activa «Color por presidente» para ver quién gobernaba cada año.",
  fuenteTexto: "Banco Mundial — World Development Indicators · Presidentes: Registraduría Nacional",
  datasets: ["comercio"],
  height: 420,
  ariaLabel: "Comercio exterior histórico de Colombia con opción de color por presidente",
  build({ comercio }) {
    return buildHistorico("comercio-historico", {
      historico: comercio!.historico,
      name: "Exportaciones",
      hoverSuffix: "% PIB",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const seguridadTasaHomicidiosHistorico: ChartDef = {
  id: "seguridad-tasa-homicidios-historico",
  titulo: "Tasa histórica de homicidios en Colombia (1990–2025)",
  pregunta: "Homicidios intencionales por cada 100.000 habitantes desde 1990. Activa «Color por presidente» para ver quién gobernó la mayor parte de cada año.",
  fuenteTexto: "Banco Mundial (UNODC) y Ministerio de Defensa Nacional · Presidentes: Registraduría Nacional",
  datasets: ["seguridad"],
  height: 420,
  ariaLabel: "Tasa histórica de homicidios por cada 100.000 habitantes en Colombia desde 1990 con opción de color por presidente",
  build({ seguridad }) {
    return buildHistorico("seguridad-tasa-homicidios-historico", {
      historico: seguridad!.historico.tasa_homicidios,
      name: "Tasa de homicidios",
      hoverSuffix: " por 100k hab.",
      hoverDecimals: 2,
      yaxisTickSuffix: "",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const seguridadSecuestrosHistorico: ChartDef = {
  id: "seguridad-secuestros-historico",
  titulo: "Secuestros históricos en Colombia (1990–2025)",
  pregunta: "Total anual de víctimas de secuestro (simple y extorsivo) desde 1990. Activa «Color por presidente» para ver bajo qué gobierno ocurrió cada ciclo.",
  fuenteTexto: "Ministerio de Defensa Nacional (Observatorio MDN) y CNMH (SIEVCAC) · Presidentes: Registraduría Nacional",
  datasets: ["seguridad"],
  height: 420,
  ariaLabel: "Total anual de víctimas de secuestro en Colombia desde 1990 con opción de color por presidente",
  build({ seguridad }) {
    return buildHistorico("seguridad-secuestros-historico", {
      historico: seguridad!.historico.secuestros,
      name: "Secuestros",
      hoverSuffix: " víctimas",
      hoverThousands: true,
      yaxisTickSuffix: "",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const seguridadExtorsionHistorico: ChartDef = {
  id: "seguridad-extorsion-historico",
  titulo: "Extorsión anual en Colombia (2003–2025)",
  pregunta: "Total anual de casos de extorsión denunciados desde 2003. Activa «Color por presidente» para ver la evolución por periodo de gobierno.",
  fuenteTexto: "Ministerio de Defensa Nacional (Observatorio MDN) · Presidentes: Registraduría Nacional",
  datasets: ["seguridad"],
  height: 420,
  ariaLabel: "Total anual de casos de extorsión en Colombia desde 2003 con opción de color por presidente",
  build({ seguridad }) {
    return buildHistorico("seguridad-extorsion-historico", {
      historico: seguridad!.historico.extorsion,
      name: "Extorsión",
      hoverSuffix: " casos",
      hoverThousands: true,
      yaxisTickSuffix: "",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};

export const seguridadCombatesHistorico: ChartDef = {
  id: "seguridad-combates-historico",
  titulo: "Acciones bélicas y afectación a la Fuerza Pública (1990–2025)",
  pregunta: "Eventos anuales de combates, hostigamientos y miembros de la Fuerza Pública afectados en actos del servicio. Activa «Color por presidente» para explorar cada ciclo del conflicto.",
  fuenteTexto: "CNMH (SIEVCAC) y Ministerio de Defensa Nacional · Presidentes: Registraduría Nacional",
  datasets: ["seguridad"],
  height: 420,
  ariaLabel: "Histórico anual de acciones bélicas, combates y afectación a la Fuerza Pública desde 1990 con opción de color por presidente",
  build({ seguridad }) {
    return buildHistorico("seguridad-combates-historico", {
      historico: seguridad!.historico.combates_afectacion,
      name: "Combates y afectación",
      hoverSuffix: " eventos/afectados",
      hoverThousands: true,
      yaxisTickSuffix: "",
      referencias: { maximo: true, minimo: true, promedio: true },
    });
  },
};
