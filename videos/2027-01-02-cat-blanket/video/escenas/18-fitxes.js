// «Box. Straw. Knock.» Tres fichas: caja, paja y capó.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, gatCap, bala, caixa, fichas } from "../comun.js";
const f = voz.frase(18);
export const empieza = "box@18", CAIXA = f.en("Box"), PALLA = f.en("Straw"), TOC = f.en("Knock");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fb8ff", "#86b0f8"); fichas(c, t, [{ T: CAIXA, dice: "BOX", color: "#4fb3c8", icono: (c) => caixa(c, 0, 100, 0.48, t, { palla: 1 }) }, { T: PALLA, dice: "STRAW", color: "#ffb03c", icono: (c) => bala(c, 0, 0, 220, 150, t) }, { T: TOC, dice: "KNOCK", color: "#ff5c8a", icono: (c) => { const k = Math.abs(Math.sin(t * 6)); e.objeto(c, (c) => { tira(c, [-120, 90 - 30 * k, -60, 60 - 40 * k, 0, 20 - 40 * k], 46, "#ff7a3d"); e.caja(c, -30, -36 - 40 * k, 100, 90, 34, "#ffd2b0"); e.caja(c, -60, 70, 190, 34, 12, "#3f8cff"); }); } }], { y0: 810 }); gatCap(c, 540, 2030 - 50 * Math.abs(Math.sin(t * 6)), 1.25, t, { boca: "risa", mira: 0, miraY: -0.7 });
  });
}
