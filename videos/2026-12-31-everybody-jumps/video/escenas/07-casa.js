// «Now. There are eight billion people in Rhode Island. And everybody wants to go home.» Todos empujan, cada uno hacia un lado: quieren irse a casa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, letrero, TEO, IRIS, BRUNO, LOLA } from "../comun.js";
const f = voz.frase(7);
export const empieza = "now@7", ARA = f.en("Now"), GENT = f.en("billion"), CASA = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CASA - 0.6, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.1; camp(c, t, { a: n ? "#ffb98a" : "#8fd0f0" }); gentada(c, t, { y1: 1800, aire: n ? 0.7 : 0.1 }); const s = n ? 1 : 0; [[TEO, 160, 800, -1], [IRIS, 420, 840, 1], [BRUNO, 670, 840, -1], [LOLA, 930, 800, 1]].forEach(([Q, x, H, d], i) => { const X = x + s * 46 * Math.sin(t * 5 + i * 2); sombra(c, X, 2136, 120); gente(c, Q, { x: X, suelo: 2130, alto: H, pose: n ? (i % 2 ? "corre" : "quieto") : "quieto", cara: n ? ["enfado", "grito", "susto", "grito"][i] : "preocupado", mira: i % 2 ? 0.8 : -0.8, giro: s * 0.06 * Math.sin(t * 8 + i), t: t + i }); }); if (n) for (let i = 0; i < 3; i++) { const k = entra(t, f.en("and") + 0.1 + i * 0.12); c.save(); c.translate(200 + i * 340, 1120 + 16 * Math.sin(t * 4 + i)); c.scale(k * 0.8, k * 0.8); e.objeto(c, (c) => { e.caja(c, -60, -10, 120, 90, 8, "#ffe9a8"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-90, 0], [0, -90], [90, 0]], 10), "#ff5c5c"); }); c.restore(); } letrero(c, 540, 850, n ? "all want to go HOME" : "8 BILLION here", n ? 90 : 116, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? CASA - 0.4 : GENT - 0.4), ang: 0.03 });
  });
}
