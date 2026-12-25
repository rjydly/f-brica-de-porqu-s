// «Do this. Rinse it with sea water. Yes, the same sea that did this to you.» El mar, con cara y muerto de vergüenza, le alcanza un cubo a Iris; ella lo mira muy mal, pero lo coge.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, cubo, gente, medusa, playa, sombra, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "do@9", ENJUAGA = f.en("rinse"), MISMO = f.en("same"), TI = f.en("you");
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, ENJUAGA - 0.3, ENJUAGA + 0.1)), m = p.rango(t, MISMO - 0.1, MISMO + 0.15), v = p.suaviza(p.rango(t, TI - 0.3, TI)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [ENJUAGA, 1], [MISMO, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    playa(c, t, { mar: 1000, y: 1760, cara: 1, ox: 690, boca: m > 0.5 ? "mal" : "feliz", cejas: m > 0.5 ? -1 : 0, mira: m > 0.5 ? 0.9 * Math.sin(t * 3) : -0.7 }); const X = p.mezcla(1000, 640, k), Y = p.mezcla(1700, 1560, k); for (const [q, W] of [["#1f1b3d", 96], ["#36aee0", 74]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(1200, 1640); c.quadraticCurveTo(950, 1500, X, Y - 250 + 9 * w); c.stroke(); } cubo(c, X, Y + 60, 0.95, t, 0.06 * w); if (m > 0.5) medusa(c, 960, 1290, 0.4, t, { boca: "risa", mira: -1 }); sombra(c, 270, 2026, 180); gente(c, IRIS, { x: 270, suelo: 2020, alto: 940, pose: "quieto", cara: m > 0.3 ? "enfado" : "dolor", mira: 1, miraY: -0.3, giro: 0.03 * w, t, manoD: [p.mezcla(330, 480, v), p.mezcla(1620, 1500, v)] });
  });
}
