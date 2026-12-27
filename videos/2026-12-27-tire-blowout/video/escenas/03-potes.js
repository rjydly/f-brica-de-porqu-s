// «But your car stands on four feet. Now it has three, and a pancake.» Tres ruedas orgullosas en fila y la cuarta, aplastada como una tortita, con sirope y mantequilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, goma, sombra, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", QUATRE = f.en("four"), TRES = f.en("three"), TORTITA = f.en("pancake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [QUATRE, 1.05], [TORTITA, 1.02], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#ffe08a", "#ffd76a", 1500); const u = p.rebota(p.rango(t, TRES + 0.1, TORTITA)), n = t > TORTITA - 0.1; [[290, 1530], [790, 1530], [290, 2000]].forEach(([x, y], i) => { sombra(c, x, y + 6, 170); goma(c, x, y - 24 * Math.abs(Math.sin(t * 6 + i)), 0.96, t, { gira: t * 3, boca: n ? "o" : "listo", cejas: n ? 0.5 : 0.4, mira: n ? (x < 500 ? 0.7 : 0) : 0.5 * w, miraY: n ? 0.7 : 0 }); }); sombra(c, 790, 2006, 230); goma(c, 780, 2000, 0.95, t, { pla: u, boca: u > 0.5 ? "mal" : "o", cejas: -0.9, mira: 0.4 * w }); if (n) { const k = p.rebota(p.rango(t, TORTITA - 0.1, TORTITA + 0.15)); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(610, 1880); g.quadraticCurveTo(790, 1850, 970, 1880); g.quadraticCurveTo(990, 1950 + 50 * k, 950, 1950 + 50 * k); g.quadraticCurveTo(930, 1900, 880, 1900); g.quadraticCurveTo(700, 1900, 660, 1930 + 30 * k); g.quadraticCurveTo(620, 1940, 610, 1880); g.closePath(); }, "#c9762b"); e.caja(c, 740, 1870 - 74 * k - 200 * (1 - k), 100, 66, 12, "#ffe27a"); }); } letrero(c, 540, 850, n ? "3 + pancake" : "4 feet", 140, { fondo: n ? "#ff9c5a" : "#fff", k: entra(t, n ? TORTITA - 0.1 : QUATRE - 0.1), ang: -0.03 });
  });
}
