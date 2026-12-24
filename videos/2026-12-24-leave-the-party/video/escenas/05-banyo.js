// «Step three. The bathroom. Say you’re going to the bathroom.» Samir, con las piernas cruzadas y bailando, señala el baño; Iris y Bruno asienten muy serios.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, SAMIR, fiesta, gente, gorro, ojos, paso, puerta, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "step@5", BANYO = f.en("bathroom"), DI = f.en("say");
export function letreroWC(c, x, y, s, t) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); e.caja(c, -110, -80, 220, 160, 26, "#fff"); c.restore(); }); texto(c, x, y + 6 * s, "WC", 110 * s, { color: "#1f6fd0" }); }
export function pinta(c, t) {
  const w = Math.sin(t * 13), a = t > DI, si = 0.1 * Math.sin(t * 11) * (a ? 1 : 0);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.12], [BANYO, 1.04], [DI, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fiesta(c, t); puerta(c, 860, 1700, 0.86, 0, "#ff9ad0"); letreroWC(c, 860, 840 + 8 * w, 1.1 + 0.12 * p.latido(t, BANYO, 0.25), t); for (const [x, q, i] of [[110, IRIS, 0], [330, BRUNO, 1]]) { sombra(c, x, 1776, 140); const r = gente(c, q, { x, suelo: 1770, alto: 760, pose: "jarras", cara: a ? "listo" : "contento", mira: 1, miraY: a ? 0.6 * Math.sin(t * 11) : 0, giro: si, t }); gorro(c, r, i ? "#7dffb0" : "#ffe27a"); } sombra(c, 610, 1946, 170); gente(c, SAMIR, { x: 610 + 16 * w, suelo: 1940 - 26 * Math.abs(w), alto: 920, pose: "quieto", cara: a ? "ahogo" : "listo", mira: a ? -1 : 1, giro: 0.07 * w, t, manoD: [800 + 14 * w, 1330], manoI: [560, 1690] }); paso(c, t, f.desde + 0.05, 3);
  });
}
