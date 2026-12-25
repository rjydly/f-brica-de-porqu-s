// «It even works on dogs. In one study, twenty one out of twenty nine caught it from a stranger.» Una fila de perros bosteza como fichas de dominó mientras el marcador sube a 21/29.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, bosteza, gente, letrero, perro } from "../comun.js";
const f = voz.frase(9);
export const empieza = "it@9", PERROS = f.en("dogs"), VEINTIUNO = f.en("twenty"), EXTRAÑO = f.en("stranger");
export function pinta(c, t) {
  const n = Math.round(21 * p.rango(t, VEINTIUNO, EXTRAÑO - 0.2)), w = Math.sin(t * 5), C = [["#d99a5c", "#8a5a34"], ["#f0e6d2", "#c9a26a"], ["#6b5a4e", "#3a2f2a"], ["#ffcf8a", "#d98a3c"], ["#b8b4c8", "#77738c"]], T = (i) => PERROS - 0.1 + i * 0.2;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [PERROS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#6fcf74"; c.fillRect(-900, 1370, 2900, 2000); c.fillStyle = "#62c067"; for (let i = 0; i < 20; i++) { p.ovalo(c, ((i * 263) % 1400) - 150, 1440 + ((i * 97) % 700), 60, 14); c.fill(); } [[1, 330], [3, 540], [2, 750]].forEach(([q, x], i) => perro(c, x + 120, 1290, 0.6, t + i, t > T(i) ? 0.75 + 0.25 * Math.sin(t * 5 + i) : 0, { col: C[q][0], oreja: C[q][1], mira: -1 })); const h = p.rango(t, f.desde - 0.2, f.desde + 0.2), r = gente(c, SAMIR, { x: 150, suelo: 1960, alto: 900, pose: "quieto", cara: h > 0.5 ? "dormido" : "normal", mira: 1, giro: 0.04 * w, t }); bosteza(c, r, h * (0.85 + 0.15 * w)); [[0, 480], [4, 770], [3, 1010]].forEach(([q, x], i) => perro(c, x, 1730, 0.92, t + i + 2, t > T(i + 2) && i !== 2 ? 0.75 + 0.25 * Math.sin(t * 5 + i) : 0, { col: C[q][0], oreja: C[q][1], mira: -1 })); if (t > VEINTIUNO - 0.1) letrero(c, 540, 860, `${n} / 29`, 190, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, VEINTIUNO - 0.1, VEINTIUNO + 0.1)), ang: -0.03 + 0.01 * w });
  });
}
