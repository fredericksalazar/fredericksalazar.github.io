import type {
  ObservatorioData,
  EmpleoData,
  ComercioData,
  PIBData,
  ExternoData,
  DemografiaData,
  SalarioMinimoData,
  IngresosData,
  SalariosCargosData,
  PresEleccionData,
  PresCandidatosData,
  Pres2026MunicipiosData,
  ComparativoData,
  SeguridadData,
} from "./types";
import type { Presidente } from "./presidentes";

const cache = new Map<string, Promise<unknown>>();

/**
 * Caché compartida entre consumidores. Intencionalmente no pasamos `AbortSignal`
 * al `fetch`: si un consumidor cancela, la promesa cacheada moriría y rompería
 * al resto. La cancelación se hace a nivel de consumidor (chequeando
 * `signal.aborted` después del await).
 */
function load<T>(name: string): Promise<T> {
  if (!cache.has(name)) {
    cache.set(
      name,
      fetch(`/data/${name}.json`, { cache: "no-cache" }).then((r) => {
        if (!r.ok) throw new Error(`Fetch ${name}.json failed: ${r.status}`);
        return r.json();
      }).catch((err) => {
        cache.delete(name);
        throw err;
      }),
    );
  }
  return cache.get(name) as Promise<T>;
}

export const loadInflacion = () => load<ObservatorioData>("data_inflacion");
export const loadPIB = () => load<PIBData>("data_pib");
export const loadComercio = () => load<ComercioData>("data_comercio");
export const loadEmpleo = () => load<EmpleoData>("data_empleo");
export const loadExterno = () => load<ExternoData>("data_externo");
export const loadDemografia = () => load<DemografiaData>("data_demografia");
export const loadSalarioMinimo = () => load<SalarioMinimoData>("data_salario_minimo");
export const loadIngresos = () => load<IngresosData>("data_ingresos");
export const loadSalariosCargos = () => load<SalariosCargosData>("data_salarios_cargos");
export const loadSeguridad = () => load<SeguridadData>("data_seguridad");
export const loadPresidentes = () =>
  load<{ fuente: string; nota: string; presidentes: Presidente[] }>("presidentes")
    .then((d) => d.presidentes);

export const loadInflacionAsc = () =>
  loadInflacion().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadPIBAsc = () =>
  loadPIB().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadComercioAsc = () =>
  loadComercio().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadEmpleoAsc = () =>
  loadEmpleo().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadExternoAsc = () =>
  loadExterno().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadDemografiaAsc = () =>
  loadDemografia().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadSalarioMinimoAsc = () =>
  loadSalarioMinimo().then((d) => ({ ...d, serie: [...d.serie].reverse() }));
export const loadSeguridadAsc = () =>
  loadSeguridad().then((d) => ({ ...d, serie: [...d.serie].reverse() }));

export const loadPres2026_1v = () => load<PresEleccionData>("data_pres_2026_1v");
export const loadPres2026_2v = () => load<PresEleccionData>("data_pres_2026_2v");
export const loadPres2022_1v = () => load<PresEleccionData>("data_pres_2022_1v");
export const loadPres2022_2v = () => load<PresEleccionData>("data_pres_2022_2v");
export const loadPresCandidatos = () => load<PresCandidatosData>("data_pres_candidatos");
export const loadPres2026_2vMunicipios = () => load<Pres2026MunicipiosData>("data_pres_2026_2v_municipios");

export const loadComparativoColUzb = () => load<ComparativoData>("data_comparativo_col_uzb");
export const loadComparativoColCog = () => load<ComparativoData>("data_comparativo_col_cog");
export const loadComparativoColPrt = () => load<ComparativoData>("data_comparativo_col_prt");
export const loadComparativoColGha = () => load<ComparativoData>("data_comparativo_col_gha");
export const loadComparativoColChe = () => load<ComparativoData>("data_comparativo_col_che");

export type DatasetName = "inflacion" | "pib" | "comercio" | "empleo" | "externo" | "demografia"
  | "salario-minimo" | "ingresos" | "salarios-cargos" | "seguridad"
  | "pres-2026-1v" | "pres-2026-2v" | "pres-2022-1v" | "pres-2022-2v" | "pres-candidatos"
  | "pres-2026-2v-municipios"
  | "comparativo-col-uzb" | "comparativo-col-cog" | "comparativo-col-prt" | "comparativo-col-gha" | "comparativo-col-che";

export interface LoadedDatasets {
  inflacion?: ObservatorioData;
  pib?: PIBData;
  comercio?: ComercioData;
  empleo?: EmpleoData;
  externo?: ExternoData;
  demografia?: DemografiaData;
  "salario-minimo"?: SalarioMinimoData;
  ingresos?: IngresosData;
  "salarios-cargos"?: SalariosCargosData;
  seguridad?: SeguridadData;
  "pres-2026-1v"?: PresEleccionData;
  "pres-2026-2v"?: PresEleccionData;
  "pres-2022-1v"?: PresEleccionData;
  "pres-2022-2v"?: PresEleccionData;
  "pres-candidatos"?: PresCandidatosData;
  "pres-2026-2v-municipios"?: Pres2026MunicipiosData;
  "comparativo-col-uzb"?: ComparativoData;
  "comparativo-col-cog"?: ComparativoData;
  "comparativo-col-prt"?: ComparativoData;
  "comparativo-col-gha"?: ComparativoData;
  "comparativo-col-che"?: ComparativoData;
}

const ASC_LOADERS = {
  inflacion: loadInflacionAsc,
  pib: loadPIBAsc,
  comercio: loadComercioAsc,
  empleo: loadEmpleoAsc,
  externo: loadExternoAsc,
  demografia: loadDemografiaAsc,
  "salario-minimo": loadSalarioMinimoAsc,
  ingresos: loadIngresos,
  "salarios-cargos": loadSalariosCargos,
  seguridad: loadSeguridadAsc,
  "pres-2026-1v": loadPres2026_1v,
  "pres-2026-2v": loadPres2026_2v,
  "pres-2022-1v": loadPres2022_1v,
  "pres-2022-2v": loadPres2022_2v,
  "pres-candidatos": loadPresCandidatos,
  "pres-2026-2v-municipios": loadPres2026_2vMunicipios,
  "comparativo-col-uzb": loadComparativoColUzb,
  "comparativo-col-cog": loadComparativoColCog,
  "comparativo-col-prt": loadComparativoColPrt,
  "comparativo-col-gha": loadComparativoColGha,
  "comparativo-col-che": loadComparativoColChe,
} as const;

export async function loadDatasets(
  names: readonly DatasetName[],
): Promise<LoadedDatasets> {
  const entries = await Promise.all(
    names.map(async (n) => [n, await ASC_LOADERS[n]()] as const),
  );
  return Object.fromEntries(entries) as LoadedDatasets;
}
