// «Your blood carries oxygen, like a little bus. And this gas steals the seats. It holds on 240 times tighter.» El bus rojo con cuatro oxígenos; el gas los echa uno a uno y se abrocha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bus, gas, letrero, oxi, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "your@5", BUS = f.en("bus"), ROBA = f.en("steals"), FUERTE = f.en("tighter");
export function vena(c, t) { c.fillStyle = "#ff9aa8"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ff8a9a"; for (let i = 0; i < 12; i++) { const x = ((i * 260 - t * 700) % 3120 + 3120) % 3120 - 900; p.ovalo(c, x, 1000 + (i % 4) * 150, 90, 34); c.fill(); } c.fillStyle = "#c9405c"; c.fillRect(-900, 1960, 2900, 900); c.fillStyle = "#ffd0d8"; for (let i = 0; i < 12; i++) { const x = ((i * 300 - t * 900) % 3600 + 3600) % 3600 - 1200; c.fillRect(x, 2070, 150, 20); } }
export function pinta(c, t) {
  const w = Math.sin(t * 6), N = 4 * p.rango(t, f.en("and") + 0.1, f.en("seats") + 0.3), g = t > f.en("it") - 0.05;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [BUS, 1], [ROBA, 1.03], [f.en("it"), 1.06], [FUERTE, 1.1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    vena(c, t); const X = p.mezcla(-600, 540, p.llega(p.rango(t, f.desde - 0.3, BUS))); bus(c, X, 1980, 0.98, t, { quien: (c, i, x, y) => { const q = Math.min(1, Math.max(0, N - i)); if (q < 1) oxi(c, x, y + 30, 66, t, { boca: q > 0 ? "o" : "feliz", mira: 0.6, cejas: q > 0 ? -0.9 : 0 }); if (q > 0) { gas(c, x, y + 40 + 200 * (1 - q), 0.46, t + i, { boca: "risa", mira: g ? 0 : 0.5 }); if (g) tira(c, [x - 80, y + 10, x + 80, y + 90], 14, "#ffd23f"); } } }); for (let i = 0; i < 4; i++) { const q = t - (f.en("and") + 0.1 + (i + 1) * (f.en("seats") + 0.2 - f.en("and")) / 4); if (q > 0 && q < 1) oxi(c, 200 + i * 206 - 260 * q, 1560 - 900 * q + 1500 * q * q, 60, t, { boca: "o", cejas: -0.9 }); } if (g) letrero(c, 540, 870, "x 240", 150, { fondo: "#ffd23f", k: p.rebota(p.rango(t, FUERTE - 0.6, FUERTE - 0.4)) * (1 + 0.03 * w), ang: -0.03 }); else if (t > ROBA - 0.1) letrero(c, 540, 870, "mine! mine!", 116, { fondo: "#c8ffeb", k: p.rebota(p.rango(t, ROBA - 0.1, ROBA + 0.1)), ang: 0.03 });
  });
}
