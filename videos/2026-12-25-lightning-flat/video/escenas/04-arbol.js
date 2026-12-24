// «And never hide under that lonely tree. It’s the tallest thing around. So it’s first in line.» Lola corre al árbol, que le dice que no; el rayo, con una lista, marca el número uno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, arbol, chispa, destello, gente, letrero, polvo, prohibido, rayo, relampago, sombra, texto, tiembla, tormenta } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", ARBOL = f.en("tree"), ALTO = f.en("tallest"), UNO = f.en("first"), COLA = f.en("line");
export function pinta(c, t) {
  const u = p.rango(t, f.desde, ARBOL), h = p.suaviza(p.rango(t, ALTO - 0.4, ALTO)), hu = p.rango(t, UNO, COLA), F = relampago(t, COLA), [a, b] = tiembla(t, COLA, 0.5, 30), w = Math.sin(t * 8), r = p.suaviza(p.rango(t, ALTO, UNO));
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.12], [ARBOL, 1.04], [ALTO, 0.98], [f.hasta + 0.4, 1.06]])(t) }, () => {
    tormenta(c, t, { flash: 0.6 * F }); sombra(c, 660, 1846, 250); arbol(c, 660, 1840, 1.02 + 0.03 * h, t, { boca: "o", cejas: -1, mira: t > UNO ? -0.8 : -0.6, miraY: t > ALTO ? -1 : 1 }); const x = hu > 0 ? p.mezcla(420, -260, hu) : p.mezcla(-180, 420, u), corre = (u > 0 && u < 1) || hu > 0; sombra(c, x, 1916, 150); if (corre) polvo(c, x + (hu > 0 ? 100 : -100), 1910, 190, (t * 2.7) % 1, { dir: hu > 0 ? 1 : -1 }); gente(c, LOLA, { x, suelo: 1910, alto: 760, pose: corre ? "corre" : "tiembla", ritmo: 1.4, cara: hu > 0 ? "grito" : t > ALTO ? "susto" : "contento", mira: hu > 0 ? -1 : 1, miraY: t > ALTO ? -1 : 0, t }); if (r > 0 && t < COLA) { rayo(c, p.mezcla(-200, 200, r), 1240, 0.62, t, { boca: "feliz", cejas: 0.5, mira: 1, brazos: [[-200, -260], [230, -300 + 14 * w]] }); } if (t > ALTO - 0.05 && t < COLA) { c.save(); c.strokeStyle = "#ffe04a"; c.lineWidth = 15; c.setLineDash([34, 24]); c.lineDashOffset = -t * 90; c.beginPath(); c.moveTo(1000, 1830); c.lineTo(1000, 1830 - 1000 * h); c.stroke(); c.restore(); } if (t > UNO - 0.05) letrero(c, 660, 1490, "No. 1", 110, { fondo: "#ff5c6c", color: "#ffffff", k: p.rebota(p.rango(t, UNO - 0.05, UNO + 0.14)), ang: -0.06 + 0.03 * w }); if (t > COLA && t < COLA + 0.45) chispa(c, 560, 380, 660, 1100, p.rango(t, COLA, COLA + 0.05), { semilla: "x", w: 46 }); prohibido(c, 420, 1560, 170, t > ARBOL && t < ALTO ? p.rebota(p.rango(t, ARBOL, ARBOL + 0.16)) : 0); destello(c, F);
  });
}
