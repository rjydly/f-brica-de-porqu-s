// «At lunch, somebody said, wow, you look tired. And you said, you too. Thanks.» En la comida, Iris suelta «you look tired»; Bruno contesta «you too. Thanks.». Pasa un grillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, tira, fondo, bocadillo, entra, BRB, IRD, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "at@3", WOW = f.en("wow"), CANSAT = f.en("tired"), TU = f.en("too"), GRACIES = f.en("thanks");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [CANSAT, 1.05], [TU, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffe9a8", "#ffe39a", 1900, "#e0a84c"); const n = t > TU - 0.35, g = t > GRACIES; gente(c, IRD, { x: 260, suelo: 2130, alto: 1000, pose: "quieto", cara: n ? "duda" : "listo", mira: 0.8, giro: 0.03 * w, t, manoD: [450, 1640 + (n ? 0 : 20 * w)], manoI: [120, 1760] }); gente(c, BRB, { x: 810, suelo: 2130, alto: 1000, pose: "quieto", cara: g ? "susto" : n ? "contento" : "normal", mira: g ? 0 : -0.8, giro: g ? 0.02 * Math.sin(t * 30) : -0.02 * w, t, manoD: [960, 1760], manoI: n && !g ? [610, 1570 + 20 * w] : [660, 1770] }); e.objeto(c, (c) => { e.caja(c, -200, 1800, 1480, 70, 20, "#a8613a"); e.caja(c, -200, 1860, 1480, 900, 0, "#8a4a2c"); for (const x of [270, 810]) { e.pieza(c, (q) => p.ovalo(q, x, 1800, 160, 34), "#fff"); e.bola(c, x - 40, 1776, 44, "#ff8a5c"); e.bola(c, x + 40, 1782, 36, "#8fe05c"); } }); if (!n) bocadillo(c, 440, 1050, "wow, you look tired", 74, entra(t, WOW - 0.1), { ang: -0.03, lado: -1 }); else if (!g) bocadillo(c, 700, 1050, "you too!", 104, entra(t, TU - 0.3), { ang: 0.03, lado: 1 }); if (g) { const X = p.mezcla(420, 640, p.rango(t, GRACIES, FIN + 0.3)), Y = 1790 - 80 * Math.abs(Math.sin(t * 10)); e.objeto(c, (c) => { tira(c, [X - 40, Y - 30, X - 80, Y - 100, X - 90, Y], 12, "#4f9a5c"); e.pieza(c, (q) => p.ovalo(q, X, Y - 40, 70, 34), "#6fc46a"); }); ojos(c, X + 40, Y - 60, 0.4, t, { boca: null }); } letrero(c, 540, 870, g ? "...thanks??" : "", 124, { fondo: "#ff9cc0", k: g ? entra(t, GRACIES) : 0, ang: -0.03 });
  });
}
