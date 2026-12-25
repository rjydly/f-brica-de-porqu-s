// «Stay. Cough. Hands on neck. Chair.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fichas, gente, rayos, silla, tos } from "../comun.js";
const f = voz.frase(11);
export const empieza = "stay@11", TODAS = [f.en("stay"), f.en("cough"), f.en("hands"), f.en("chair")];
const uno = (pose, cara, op) => (c, t) => p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: SAMIR, pose, cara, t, ...op });
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f9e8e", "#4aaa9a"); fichas(c, t, [{ T: TODAS[0], dice: "STAY", color: "#ff8f5c", icono: uno("sentado", "ahogo") }, { T: TODAS[1], dice: "COUGH", color: "#a06bff", icono: (c, t) => { uno("empuja", "dolor", { mira: 1, x: -40 })(c, t); c.save(); c.scale(0.4, 0.4); tos(c, 90, -120, t); c.restore(); } }, { T: TODAS[2], dice: "NECK", color: "#ff5c6c", icono: uno("cuello", "ahogo") }, { T: TODAS[3], dice: "CHAIR", color: "#4cc9f0", icono: (c, t) => silla(c, 0, 118, 0.36, t, { boca: "risa" }) }]);
  });
}
