// «You see it now, don’t you?» La foto, muy cerca: él, ella y el perro, los tres con la misma cara; giran los ojos hacia nosotros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, ELLA, fondo, gente, lazo, letrero, perro } from "../comun.js";
const f = voz.frase(13);
export const empieza = "you@13", VES = f.en("see"), NO = f.en("don't");
export function pinta(c, t) {
  const m = t > NO - 0.2 ? 0 : 0.9 * Math.sign(Math.sin(t * 5)), k = p.llega(p.rango(t, NO - 0.35, NO)), w = Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [VES, 1.05], [f.hasta + 0.4, 1.2]])(t) }, () => {
    fondo(c, "#ffe0b8", "#ffd9aa", 2400, "#c98a5c"); gente(c, EL, { x: 270, suelo: 2330, alto: 1150, pose: "quieto", cara: t > NO - 0.2 ? "susto" : "feliz", mira: m, giro: 0.02 * w, t }); lazo(c, gente(c, ELLA, { x: 810, suelo: 2330, alto: 1150, pose: "quieto", cara: t > NO - 0.2 ? "susto" : "feliz", mira: m, giro: 0.02 * w, t })); if (k > 0) perro(c, 540, 2330 - 330 * k, 1.15, t, { mira: 0, boca: "raya", col: "#b97a50", pelo: "#2f2330" }); if (t > VES - 0.15) letrero(c, 540, 870, t > NO - 0.15 ? "x 3" : "uh-oh", 140, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > NO - 0.15 ? NO - 0.15 : VES - 0.15, (t > NO - 0.15 ? NO - 0.15 : VES - 0.15) + 0.2)), ang: 0.03 });
  });
}
