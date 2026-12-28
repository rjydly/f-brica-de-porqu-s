// «They took the TV. They didn't take you.» En la pared, el hueco del televisor; Teo abraza a su madre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, TEOP, MARE, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(17);
export const empieza = "they@17", TELE = f.en("tv"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TELE, 1.06], [f.en('they', 2) - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffdca8", "#ffd49a", 1880, "#c98a4c"); const n = t > f.en("they", 2) - 0.05; if (!n) { c.fillStyle = "#ffe9c6"; c.fillRect(230, 1050, 620, 380); c.strokeStyle = "#e0b070"; c.lineWidth = 10; c.setLineDash([36, 24]); c.lineDashOffset = -t * 40; c.strokeRect(230, 1050, 620, 380); c.setLineDash([]); tira(c, [540, 1430, 600 + 14 * w, 1530, 560, 1640], 12, "#33324f"); e.objeto(c, (c) => { e.caja(c, 170, 1650, 740, 240, 20, "#8a5a44"); e.caja(c, 210, 1690, 310, 160, 12, "#a87050"); e.caja(c, 560, 1690, 310, 160, 12, "#a87050"); }); letrero(c, 540, 850, "no TV", 150, { fondo: "#fff", k: entra(t, TELE - 0.15), ang: -0.03 }); return; } const q = p.suaviza(p.rango(t, f.en("they", 2) - 0.1, f.en("take") + 0.1)); sombra(c, 360, 2020, 190); sombra(c, 720, 2020, 190); gente(c, MARE, { x: 960 - 250 * q, suelo: 2014, alto: 980, pose: q < 1 ? "corre" : "quieto", cara: "contento", mira: -0.8, t, manoI: q < 1 ? undefined : [530, 1620 + 5 * w] }); gente(c, TEOP, { x: 110 + 255 * q, suelo: 2014, alto: 950, pose: q < 1 ? "corre" : "quieto", cara: "contento", mira: 0.8, t: t + 0.4, manoD: q < 1 ? undefined : [565, 1650 + 5 * w] }); corazones(c, 540, 1230, t); letrero(c, 540, 850, "still YOU", 150, { fondo: "#ffd23f", k: entra(t, TU - 0.25), ang: 0.03 });
  });
}
