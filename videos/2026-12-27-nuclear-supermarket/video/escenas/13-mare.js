// «Then you think about your mom. Don't go get her. She's inside too. And that keeps you both safe.» La madre, en su casa y con la ventana cerrada, saluda: también está dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, LOL, SENYORA, botiga, gra, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(13);
export const empieza = "then@13", MARE = f.en("mom"), NO = f.en("don't"), DINS = f.en("inside"), DIU = f.en("safe");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MARE, 1.05], [NO, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NO - 0.05, d = t > f.en("she's") - 0.05; if (n && !d) { botiga(c); sombra(c, 430, 2010, 180); gente(c, LOL, { x: 430 + (t > NO ? 14 * Math.sin(t * 12) : 0), suelo: 2004, alto: 960, pose: "quieto", cara: "preocupado", mira: 0.9, t, manoD: [620, 1700 + 10 * w] }); e.objeto(c, (c) => e.bola(c, 640, 1690 + 10 * w, 26, "#ffd23f")); prohibido(c, 850, 1560, 130, entra(t, NO)); letrero(c, 540, 850, "stay put", 140, { fondo: "#ff5c5c", color: "#fff", k: entra(t, NO - 0.05), ang: -0.03 }); return; } fondo(c, "#ffe0ae", "#ffd89c", 1930, "#c98a4c"); e.objeto(c, (c) => { e.caja(c, 640, 1040, 360, 420, 16, "#fff"); e.caja(c, 670, 1070, 300, 360, 8, "#8f86c8"); e.caja(c, 812, 1070, 16, 360, 4, "#fff"); e.caja(c, 640, 1440, 360, 34, 10, "#fff"); }); gra(c, 740, 1170 + 60 * ((t * 0.5) % 1), 40, t); gra(c, 900, 1300 - 40 * w, 44, t + 1); sombra(c, 400, 2010, 200); gente(c, SENYORA, { x: 400, suelo: 2004 - 6 * Math.abs(w), alto: 1000, pose: d ? "saluda" : "quieto", cara: d ? "contento" : "preocupado", mira: d ? 0 : 0.3, giro: 0.02 * w, t,  }); const S = t > DIU - 0.25; letrero(c, 540, 850, S ? "both SAFE" : d ? "inside, too" : "mom?", 130, { fondo: d ? "#8fe05c" : "#fff", k: entra(t, S ? DIU - 0.25 : d ? DINS - 0.2 : MARE - 0.1), ang: -0.03 });
  });
}
