// «You jump into a hole that goes all the way through the Earth. In thirty-eight minutes, you're on the other side.» Bruno en bañador al borde de un agujero en su jardín; salta; la bolita cruza la Tierra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, jardi, forat, espai, tall, minut, sombra, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FORAT = f.en("hole"), TERRA = f.en("Earth"), TRENTA = f.en("thirty-eight"), ALTRE = f.en("other");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [FORAT, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const TT = f.en("all") - 0.05; if (t < TT) { jardi(c, t); forat(c, 640, 1990, 300); const u = p.rango(t, FORAT - 0.35, FORAT + 0.5), k = 4 * u * (1 - u), X = p.mezcla(230, 640, Math.min(1, u * 1.5)); c.save(); if (u > 0.45) { c.beginPath(); c.rect(-900, -900, 2900, 2890); c.clip(); } if (u < 0.1) sombra(c, X, 1990, 150); bru(c, { x: X, suelo: 1980 - 330 * k * (u < 0.6 ? 1 : 0.8) + 1500 * Math.max(0, u - 0.62) * 1.9, alto: 860, pose: u > 0 ? "arriba" : "quieto", cara: u > 0.4 ? "grito" : "contento", mira: 0.7, miraY: 0.4, giro: 0.2 * u, t }); c.restore(); if (u > 0.45) { c.save(); c.beginPath(); c.rect(-900, 1990, 2900, 400); c.clip(); c.restore(); } letrero(c, 540, 850, "JUMP!", 180, { fondo: "#ffd23f", k: entra(t, 0.1), ang: -0.03 }); return; } espai(c, t); const u = p.suaviza(p.rango(t, TT + 0.2, ALTRE + 0.2)); tall(c, 540, 1540, 440, t, p.mezcla(-1.06, 1.06, u), { cua: u > 0 && u < 1 ? 34 : 0 }); if (t > TRENTA - 0.3) minut(c, 900, 1150, 38 * p.rango(t, TRENTA - 0.2, ALTRE + 0.2), t, entra(t, TRENTA - 0.3)); letrero(c, 540, 850, t > TRENTA - 0.2 ? "38 MINUTES" : "all the way THROUGH", t > TRENTA - 0.2 ? 144 : 88, { fondo: t > TRENTA - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > TRENTA - 0.2 ? TRENTA - 0.1 : TT + 0.05), ang: 0.03 });
  });
}
