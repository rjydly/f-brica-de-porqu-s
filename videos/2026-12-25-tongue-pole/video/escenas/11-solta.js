// «Wait until it lets go. Then, a doctor, if it hurts or it doesn’t stop bleeding.» La lengua se suelta y sale rebotada a la boca; luego, la lengua, con tirita, saluda a la doctora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, TEU, calle, estallido, farola, fondo, gente, lengua, lenguaP, letrero, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "wait@11", SUELTA = f.en("go"), MEDICO = f.en("doctor"), DUELE = f.en("hurts");
export function pinta(c, t) {
  const n = t > f.en("then") - 0.12, T = SUELTA - 0.05, u = p.rango(t, T, T + 0.16), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [SUELTA, 1.03], [f.en("then") - 0.12, 1.08], [f.en("then"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { calle(c, t); sombra(c, 800, 2004, 150); farola(c, 800, 2000, 1.12, t, { boca: u >= 1 ? "risa" : "raya", roja: 0.6, mira: -0.8 }); sombra(c, 420, 2004, 170); const r = gente(c, TEU, { x: 420 - 40 * u, suelo: 2000 - 60 * Math.sin(p.rango(t, T, T + 0.4) * 3.14), alto: 940, pose: u >= 1 ? "arriba" : "quieto", cara: u >= 1 ? "feliz" : "ahogo", mira: u >= 1 ? 0 : 0.8, giro: 0.05, t }), [x, y] = r.boca; if (u < 1) lengua(c, x + 4, y + 6, p.mezcla(728, x + 30, u), y + 4, { w: 54, cae: 60 * u }); estallido(c, 700, y, 220, p.rango(t, T, T + 0.3), "#ffe04a"); letrero(c, 540, 870, u > 0 ? "POP!" : "wait...", 136, { fondo: u > 0 ? "#8fe05c" : "#fff", k: p.rebota(p.rango(t, u > 0 ? T : f.desde + 0.05, (u > 0 ? T : f.desde + 0.05) + 0.2)), ang: 0.04 }); return; } fondo(c, "#c6efe8", "#b9e6de", 1900, "#6ab8ac"); e.objeto(c, (c) => { e.caja(c, 90, 1040, 230, 230, 24, "#fff"); e.caja(c, 180, 1070, 50, 170, 8, "#ff3b4e"); e.caja(c, 120, 1130, 170, 50, 8, "#ff3b4e"); }); sombra(c, 730, 2004, 160); gente(c, { ...IRIS, ropa: "#fff", franja: "#8fdcff" }, { x: 730, suelo: 2000, alto: 900, pose: "saluda", cara: "contento", mira: -0.8, giro: 0.03 * w, t }); sombra(c, 320, 2004, 190); lenguaP(c, 320, 2000, 1.2, t, { boca: t > DUELE - 0.2 ? "mal" : "feliz", cejas: t > DUELE - 0.2 ? -0.7 : 0, mira: 0.8, venda: 1, brazos: [[-190, -90], [190, -260 + 22 * w]] }); letrero(c, 540, 870, t > DUELE - 0.2 ? "if it hurts" : "hi, doctor", 116, { fondo: "#fff", k: p.rebota(p.rango(t, t > DUELE - 0.2 ? DUELE - 0.2 : MEDICO - 0.2, (t > DUELE - 0.2 ? DUELE - 0.2 : MEDICO - 0.2) + 0.2)), ang: -0.03 });
  });
}
