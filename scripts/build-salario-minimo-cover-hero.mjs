/**
 * build-salario-minimo-cover-hero.mjs
 * Portada og:image (1200x630 PNG RGB) del análisis del salario mínimo en Colombia
 * con el diseño HERO del Observatorio (scripts/lib/cover-hero.mjs).
 *
 * Lee public/data/data_salario_minimo.json y public/data/data_inflacion.json para
 * sincronizar año y cifras con los contratos publicados.
 *   Salida: public/images/blog/salario-minimo-colombia-<anio>-cover.png
 *
 * Uso: node scripts/build-salario-minimo-cover-hero.mjs
 */

import { readFile } from "node:fs/promises";
import { AZUL, FONT, MUTED, badgeSvg, coverHeroSvg, escribirCoverPng } from "./lib/cover-hero.mjs";

const fmt0 = (n) => n.toLocaleString("es-CO", { maximumFractionDigits: 0 });
const fmtDec = (n, d = 1) => n.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d });

async function main() {
  const smlv = JSON.parse(await readFile("public/data/data_salario_minimo.json", "utf8"));
  const infl = JSON.parse(await readFile("public/data/data_inflacion.json", "utf8"));

  const fila = smlv.serie[0];
  const anio = fila.periodo.slice(0, 4);
  const basico = fila.salario_minimo;
  const variacion = fila.variacion_pct;
  const total = fila.total_con_auxilio;
  const ipcActual = infl.indicadores.inflacion_anual.actual.valor;

  const svg = await coverHeroSvg(`${badgeSvg("Mercado Laboral · Colombia")}

    <text x="0" y="196" font-family="${FONT}" font-size="46" font-weight="700" fill="${AZUL}" letter-spacing="-1">Salario mínimo</text>
    <text x="0" y="254" font-family="${FONT}" font-size="46" font-weight="700" fill="${AZUL}" letter-spacing="-1">en Colombia ${anio}:</text>
    <text x="0" y="312" font-family="${FONT}" font-size="46" font-weight="700" fill="${AZUL}" letter-spacing="-1">+${fmtDec(variacion, 1)}% por acuerdo</text>

    <text x="2" y="372" font-family="${FONT}" font-size="20" fill="${MUTED}">Básico <tspan font-weight="700" fill="${AZUL}">$${fmt0(basico)}</tspan>  ·  Con auxilio <tspan font-weight="700" fill="${AZUL}">$${fmt0(total)}</tspan></text>
    <text x="2" y="404" font-family="${FONT}" font-size="20" fill="${MUTED}">IPC referencia <tspan font-weight="700" fill="#dc2626">${fmtDec(ipcActual, 2)}%</tspan>  ·  Serie histórica 2003–${anio}</text>`);

  const out = `public/images/blog/salario-minimo-colombia-${anio}-cover.png`;
  console.log(`OK -> ${await escribirCoverPng(svg, out)}  (${anio})`);
}

main().catch((e) => { console.error(e); process.exit(1); });
