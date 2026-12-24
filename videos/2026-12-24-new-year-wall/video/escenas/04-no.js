// «Rome said, stop. Segeda said, no.» Un romano gigante tapa el sol y planta la mano; el vecino, sin dejar de mirarle a los ojos, pone otra piedra. Toc.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, colinas, muralla, piedra, romano, sombra, texto, tiembla, vecino, polvo } from "../comun.js";
const f = voz.frase(4);
export const empieza = "rome@4", ALTO = f.en("stop"), NO = f.en("no");
export function pinta(c, t) {
  const w = Math.sin(t * 9), [a, b] = tiembla(t, ALTO, 0.35, 28), v = p.suaviza(p.rango(t, f.en("segeda") - 0.15, NO - 0.05)), k = p.rebota(p.rango(t, ALTO - 0.06, ALTO + 0.14)), u = p.rango(t, NO - 0.35, NO), sube = p.rebota(p.rango(t, f.desde - 0.2, f.desde + 0.35));
  p.pantalla(c, { x: p.mezcla(600, 420, v) + a, y: p.mezcla(1020, 1150, v) + b, zoom: p.recorrido([[f.desde, 1], [ALTO, 1.08], [NO - 0.1, 1.24], [f.hasta + 0.6, 1.36]])(t) }, () => {
    colinas(c, t, { pueblo: 0, cielo: "#ffb86b" }); const S = 2500 + 900 * (1 - sube); romano(c, GENERAL, { x: 760, suelo: S, alto: 1750, pose: "quieto", cara: t > NO ? "susto" : "enfado", mira: -1, miraY: 0.7, giro: -0.03 + 0.01 * w, t, manoI: t > ALTO - 0.1 && t < NO ? [500, 1480] : undefined }, { capa: 1 });
    if (t < NO - 0.2) texto(c, 400, 800, "STOP!", 190, { color: "#ff3b4e", contorno: "#ffffff", k, ang: -0.1 + 0.02 * w }); muralla(c, -160, 1880, 15); const vx = 330; sombra(c, vx, 1930, 130); vecino(c, { x: vx, suelo: 1926, alto: 640, pose: "quieto", cara: v > 0.4 ? "enfado" : "duda", mira: 1, miraY: -0.7, giro: 0.03 * w, t, manoI: [vx - 110, p.mezcla(1520, 1590, u)], manoD: [vx - 40, p.mezcla(1520, 1590, u)] }); e.objeto(c, (c) => piedra(c, vx - 150, p.mezcla(1480, 1530, u * u), 0.85, 0.15 * (1 - u))); if (t > NO) { polvo(c, vx - 150, 1570, 160, p.rango(t, NO, NO + 0.5)); texto(c, 330, 1010, "NO.", 170, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NO, NO + 0.14)) }); }
  });
}
