// «Send this to the friend who says, I’m just going to the bathroom.» En otra fiesta, Bruno señala el baño con cara de santo mientras camina hacia la salida; el perro espía ya le espera en la puerta con el abrigo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, abrigo, fiesta, gente, gorro, perro, puerta, sombra, vaso } from "../comun.js";
import { letreroWC } from "./05-banyo.js";
const f = voz.frase(16);
export const empieza = "send@16", DICE = f.en("says"), BANYO = f.en("bathroom");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, DICE, BANYO + 0.2)), x = p.mezcla(430, 800, u), w = Math.sin(t * 8), v = p.suaviza(p.rango(t, DICE + 0.2, BANYO));
  p.pantalla(c, { x: p.mezcla(400, 1010, v), y: 1120, zoom: p.recorrido([[f.desde, 1.08], [DICE, 1.02], [BANYO, 1], [f.hasta + 0.6, 1.16]])(t) }, () => {
    fiesta(c, t, { pared: "#2f8f8a", raya: "#389b95", suelo: "#246b6b" }); puerta(c, 90, 1660, 0.8, 0, "#ff9ad0"); letreroWC(c, 90, 860, 1, t); sombra(c, 700 - 200 * u, 1786, 140); const l = gente(c, LOLA, { x: 700 - 120 * u, suelo: 1780, alto: 760, pose: "jarras", cara: "listo", mira: u > 0.4 ? 1 : -1, giro: 0.07 * w, t }); gorro(c, l, "#ffe27a"); puerta(c, 1330, 1780, 1, p.rango(t, BANYO - 0.4, BANYO), "#ffc93c", "#232a5c"); sombra(c, x, 1926, 160); const r = gente(c, BRUNO, { x, suelo: 1920, alto: 900, pose: u > 0 && u < 1 ? "camina" : "quieto", cara: u >= 1 ? "listo" : "contento", mira: u > 0.5 ? 1 : -1, giro: 0.04 * w, t, ...(u < 0.15 ? { manoI: [x - 190, 1430 + 10 * w] } : {}), manoD: [x + 130, 1500] }); vaso(c, r.manoD[0], r.manoD[1] + 30, 0.6, t, { cara: "raya", mira: -1 }); sombra(c, 1230, 1916, 190); perro(c, 1230, 1910, 0.95, t, { dir: -1, sombrero: 1, gabardina: 1, mira: -1, guinya: t > BANYO + 0.3, abrigo: (c) => abrigo(c, 20, -20, 0.62, t, { col: "#c9303f", ang: 0.06 * w }) });
  });
}
