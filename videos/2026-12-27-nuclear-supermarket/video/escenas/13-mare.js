// «And your mom? She's inside too. Don't go get her. She'd say the same.» La madre, en su casa y con la ventana cerrada, levanta el dedo: quédate ahí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, bocadillo, entra, LOL, SENYORA, botiga, gra, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", MARE = f.en("mom"), DINS = f.en("inside"), NO = f.en("don't"), DIU = f.en("same");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DINS, 1.06], [NO, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NO - 0.05, d = t > f.en("she'd") - 0.05; if (n && !d) { botiga(c); sombra(c, 430, 2010, 180); gente(c, LOL, { x: 430 + (t > NO ? 14 * Math.sin(t * 12) : 0), suelo: 2004, alto: 960, pose: "quieto", cara: "preocupado", mira: 0.9, t, manoD: [620, 1700 + 10 * w] }); e.objeto(c, (c) => e.bola(c, 640, 1690 + 10 * w, 26, "#ffd23f")); prohibido(c, 850, 1560, 130, entra(t, NO)); letrero(c, 540, 850, "stay put", 140, { fondo: "#ff5c5c", color: "#fff", k: entra(t, NO - 0.05), ang: -0.03 }); return; } fondo(c, "#ffe0ae", "#ffd89c", 1930, "#c98a4c"); e.objeto(c, (c) => { e.caja(c, 640, 1040, 360, 420, 16, "#fff"); e.caja(c, 670, 1070, 300, 360, 8, "#8f86c8"); e.caja(c, 812, 1070, 16, 360, 4, "#fff"); e.caja(c, 640, 1440, 360, 34, 10, "#fff"); }); gra(c, 740, 1170 + 60 * ((t * 0.5) % 1), 40, t); gra(c, 900, 1300 - 40 * w, 44, t + 1); sombra(c, 400, 2010, 200); gente(c, SENYORA, { x: 400, suelo: 2004 - 6 * Math.abs(w), alto: 1000, pose: "quieto", cara: d ? "enfado" : "feliz", mira: d ? 0 : 0.3, giro: 0.02 * w, t, manoD: d ? [610 + 26 * Math.sin(t * 13), 1330] : [545, 1700], manoI: d ? [270, 1700] : undefined }); if (d) bocadillo(c, 560, 870, "STAY. THERE.", 116, entra(t, f.en("she'd")), { ang: 0.02, lado: -1 }); else letrero(c, 540, 850, t > DINS - 0.2 ? "inside, too" : "mom?", 130, { fondo: t > DINS - 0.2 ? "#8fe05c" : "#fff", k: entra(t, t > DINS - 0.2 ? DINS - 0.2 : MARE - 0.1), ang: -0.03 });
  });
}
