// «So stay at the table. And put both hands on your neck. Everybody knows that sign.» Samir vuelve a la silla y se lleva las manos al cuello; una por una, a todas las cabezas les salta un ¡!
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, NORA, SAMIR, TEO, estallido, gente, letrero, mesa, resto, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", MESA = f.en("table"), CUELLO = f.en("neck"), SEÑAL = f.en("knows");
export function pinta(c, t) {
  const k = t > CUELLO - 0.35, s = t > SEÑAL - 0.1, w = Math.sin(t * 6), G = [[NORA, 90], [TEO, 350], [IRIS, 730], [BRUNO, 990]];
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.06], [CUELLO, 1.2], [SEÑAL, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    resto(c, t); G.forEach(([q, x], i) => { const T = SEÑAL - 0.1 + i * 0.09, on = t > T; gente(c, q, { x, suelo: 1960 - (on ? 50 * p.latido(t, T + 0.12, 0.3) : 0), alto: 780, pose: on ? "arriba" : "quieto", cara: on ? "susto" : "duda", mira: x < 540 ? 1 : -1, giro: 0.03 * Math.sin(t * 5 + i), t: t + i }); if (on) texto(c, x, 960, "!", 190, { color: "#ff3b4e", contorno: "#fff", k: p.rebota(p.rango(t, T, T + 0.16)) }); }); gente(c, SAMIR, { x: 540, suelo: 2160, alto: 1020, pose: k ? "cuello" : "quieto", cara: "ahogo", mira: 0, giro: 0.02 * Math.sin(t * 20), t, tinte: ["#c04aa0", 0.35] }); if (k) { c.save(); c.globalAlpha = 0.9; c.strokeStyle = "#ffe04a"; c.lineWidth = 15; for (const r of [0, 1]) { const u = (t * 1.5 + r / 2) % 1; c.globalAlpha = 1 - u; p.circulo(c, 540, 1610, 130 + 180 * u); c.stroke(); } c.restore(); } mesa(c, 540, 1970, 1.2, t, { bote: 10 * Math.abs(w) });
  });
}
