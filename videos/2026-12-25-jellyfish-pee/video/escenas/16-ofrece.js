// «Send this to the friend who’d offer a little too fast.» Iris en casa: Bruno sale del armario, de detrás del sofá y del cuadro, siempre con la mano levantada; ella cierra los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, IRIS, bocadillo, estallido, fondo, gente, sombra } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", OFRECE = f.en("offer"), RAPIDO = f.en("fast");
export function pinta(c, t) {
  const w = Math.sin(t * 7), T = [f.desde + 0.35, OFRECE - 0.35, RAPIDO - 0.1], k = T.map((x) => (t > x ? p.rebota(p.rango(t, x, x + 0.2)) : 0));
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.14], [OFRECE, 1], [f.hasta + 0.6, 1.08]])(t) }, () => {
    fondo(c, "#ffc9de", "#ffbdd6", 1780, "#c9789a"); e.objeto(c, (c) => { e.caja(c, 640, 640, 360, 440, 16, "#c98a52"); }); c.fillStyle = "#8fdcff"; c.fillRect(672, 672, 296, 376); if (k[1] > 0) { c.save(); c.beginPath(); c.rect(672, 560, 296, 488); c.clip(); gente(c, HEROE, { x: 820, suelo: 1400 + 300 * (1 - k[1]), alto: 660, pose: "saluda", cara: "contento", mira: -0.6, t }); c.restore(); } e.objeto(c, (c) => { e.caja(c, 30, 900, 330, 900, 16, "#a8703c"); c.fillStyle = "#4a2f1c"; c.fillRect(60, 930, 270, 850); }); if (k[0] > 0) { c.save(); c.beginPath(); c.rect(60, 930, 270, 850); c.clip(); gente(c, HEROE, { x: 195, suelo: 1790, alto: 760 * k[0], pose: "saluda", cara: "contento", mira: 0.8, t: t + 1 }); c.restore(); } e.objeto(c, (c) => { c.save(); c.translate(k[0] > 0 ? 330 : 60, 0); c.scale(k[0] > 0 ? 0.24 : 1, 1); e.caja(c, 0, 930, 270, 850, 10, "#c98a52"); c.restore(); }); e.objeto(c, (c) => { e.caja(c, 330, 1470, 760, 430, 90, "#8a6fd0"); }); sombra(c, 620, 2016, 190); gente(c, IRIS, { x: 620, suelo: 2010, alto: 860, pose: "jarras", cara: k[2] > 0 ? "dolor" : k[0] > 0 ? "enfado" : "normal", mira: k[1] > 0 ? 1 : k[0] > 0 ? -1 : 0, giro: 0.03 * w, t }); if (k[2] > 0) gente(c, HEROE, { x: 900, suelo: 2520 - 260 * k[2], alto: 1000, pose: "saluda", cara: "feliz", mira: -1, giro: 0.06 * w, t: t + 2 }); if (k[2] > 0.5) bocadillo(c, 345, 800, "Need help?", 92, p.rebota(p.rango(t, RAPIDO, RAPIDO + 0.2)), { lado: 1, ang: -0.03 });
  });
}
