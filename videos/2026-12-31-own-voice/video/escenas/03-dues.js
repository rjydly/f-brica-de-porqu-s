// «Here's what's going on. When you talk, you hear yourself twice.» Nora habla y se oye dos veces: dos ondas, una fuera y otra dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, arcs, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "here's@3", PARLES = f.en("talk"), SENTS = f.en("hear"), DOS = f.en("twice");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.09]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > DOS - 0.2; fondo(c, "#4a43a0", "#453e98", 2060, "#38327f"); const m = t > PARLES - 0.2; sombra(c, 540, 2130, 190); const h = gente(c, JO, { x: 540, suelo: 2120, alto: 1000, pose: "quieto", cara: n ? "susto" : m ? "contento" : "listo", habla: m, mira: 0.2 * Math.sin(t * 2), t }); if (m) { arcs(c, h.cabeza[0] + 150, h.cabeza[1] + 40, t, { col: "#8fd0ff", dir: 1, pas: 56 }); if (n || t > SENTS) arcs(c, h.cabeza[0] - 150, h.cabeza[1] + 40, t, { col: "#ffd23f", dir: -1, pas: 56 }); } if (n) for (const [x, s, col, q] of [[170, "1", "#ffd23f", 0], [910, "2", "#8fd0ff", 0.14]]) { const k = entra(t, DOS - 0.15 + q); e.objeto(c, (c) => e.bola(c, x, 1760, 96 * k, col)); texto(c, x, 1766, s, 140 * k); } letrero(c, 540, 850, n ? "you hear it TWICE" : "when you TALK...", n ? 98 : 104, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? DOS - 0.2 : PARLES - 0.15), ang: -0.03 });
  });
}
