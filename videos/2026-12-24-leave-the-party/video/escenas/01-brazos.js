// «How to leave a party without saying goodbye to anyone.» Samir va hacia la puerta y le salen brazos de todas partes que quieren abrazarlo; se cuela agachándose.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TODOS, brazo, fiesta, gente, polvo, puerta, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SIN = f.en("without"), ADIOS = f.en("goodbye");
export function pinta(c, t) {
  const u = p.rango(t, 0, SIN), x = p.mezcla(250, 560, u), w = Math.sin(t * 8), ag = t > ADIOS, dentro = p.rango(t, SIN - 0.15, SIN + 0.2);
  p.pantalla(c, { x: 540, y: 1100, zoom: p.recorrido([[0, 1.12], [SIN, 1], [ADIOS, 1.06], [f.hasta + 0.4, 1.18]])(t) }, () => {
    fiesta(c, t); puerta(c, 930, 1700, 0.9, 0.2); sombra(c, x, 1906, 170); if (t < SIN) polvo(c, x - 110, 1900, 180, (t * 2.6) % 1, { dir: -1 }); gente(c, SAMIR, { x, suelo: 1900, alto: 920, pose: t < SIN ? "corre" : ag ? "agachado" : "quieto", ritmo: 1.2, cara: t < SIN ? "contento" : "susto", mira: t < SIN ? 1 : Math.sin(t * 10), giro: 0.06 * w, t }); const B = [[-200, 900, 330, 1040, 0], [-200, 1250, 215, 1360, 1], [1300, 800, 790, 1010, 2], [1300, 1200, 860, 1330, 3], [260, 2300, 380, 1760, 4], [900, 2300, 750, 1740, 0], [-200, 1650, 260, 1600, 2], [1300, 1600, 860, 1560, 1]]; e.objeto(c, (c) => B.forEach(([a, b, m, n, i], k) => { const q = p.llega(p.rango(t, k < 4 ? 0 - (k % 2) * 0.1 : SIN + k * 0.05, k < 4 ? 0.12 + k * 0.1 : SIN + 0.2 + k * 0.05)) * (k < 4 ? 0.62 + 0.38 * dentro : 1), g = 26 * Math.sin(t * 9 + k * 1.3); if (q > 0.02) brazo(c, a, b, p.mezcla(a, m + g, q), p.mezcla(b, n + g * 0.6, q), TODOS[i].ropa ?? ["#ec4f9c", "#4a7af0", "#ffb52e", "#ff7a3d", "#ff7a3d"][i], ["#eeb083", "#ffd2b0", "#7d4b32", "#b97a50", "#ffd2b0"][i]); }));
  });
}
