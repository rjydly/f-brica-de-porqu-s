// «Send this to the friend who eats like someone’s about to steal it.» Bruno abrazado a una montaña de comida, engullendo y mirando a los lados; aparece una mano por la patata y él gruñe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, bocadillo, gente, mesa, resto, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", COME = f.en("eats"), ROBA = f.en("steal");
export function pinta(c, t) {
  const w = Math.sin(t * 5), u = p.suaviza(p.rango(t, ROBA - 0.7, ROBA)), g = t > ROBA, m = Math.sin(t * 17);
  p.pantalla(c, { x: 540, y: 1170, zoom: p.recorrido([[f.desde, 1.14], [COME, 1.02], [f.hasta + 0.6, 1.12]])(t) }, () => {
    resto(c, t); if (u > 0) gente(c, NORA, { x: 960, suelo: 2020, alto: 900, pose: "quieto", cara: g ? "susto" : "listo", mira: -1, giro: 0.03 * w, t }); gente(c, BRUNO, { x: 440, suelo: 2100, alto: 1060, pose: "quieto", cara: g ? "enfado" : "contento", mira: g ? 1 : Math.sign(w), giro: 0.05 * m, t }); e.objeto(c, (c) => { e.pieza(c, (q) => p.ovalo(q, 440, 1870, 380, 60), "#e9ecff"); for (const [x, y, r, col] of [[250, 1810, 70, "#ffcf5c"], [360, 1790, 84, "#a8483c"], [480, 1800, 80, "#6fcf4a"], [600, 1810, 76, "#ff9d4c"], [310, 1710, 66, "#ff5c6c"], [430, 1690, 74, "#ffcf5c"], [550, 1710, 66, "#a8483c"]]) e.bola(c, x, y + 4 * Math.sin(t * 9 + x), r, col); for (let i = 0; i < 4; i++) { c.save(); c.translate(640 + i * 26, 1770); c.rotate(-0.3 + i * 0.2); e.caja(c, -12, -110, 24, 120, 6, "#ffd23c"); c.restore(); } e.caja(c, -100, 1890, 1300, 90, 16, "#c98a52"); for (const [a, b] of [[170, 330], [730, 550]]) tira(c, [a, 1660, a + (a < 440 ? -30 : 30), 1830, b, 1870], 76, "#4c7fe0"); e.bola(c, 340, 1872, 50, "#ffd2b0"); e.bola(c, 540, 1872, 50, "#ffd2b0"); if (u > 0) { const X = p.mezcla(1050, 720, u) + (g ? 200 * p.rango(t, ROBA, ROBA + 0.2) : 0); tira(c, [980, 1610, 1000, 1700, X + 40, 1690], 54, "#ff7a3d"); e.bola(c, X, 1690, 44, "#ffd2b0"); } }); if (g) bocadillo(c, 400, 880, "MINE!", 170, p.rebota(p.rango(t, ROBA, ROBA + 0.16)), { lado: -1, col: "#ff3b4e", ang: -0.05 + 0.02 * Math.sin(t * 30) });
  });
}
