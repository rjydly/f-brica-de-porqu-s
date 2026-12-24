// «And scissors eat paper.» La tijera, con hambre, se come la hoja a mordiscos hasta que no queda nada; vuelan recortes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, hoja, tijera } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", TIJERA = f.en("scissors"), COME = f.en("eat");
export function pinta(c, t) {
  const n = 5, T0 = COME - 0.2, d = 0.2, i = Math.floor((t - T0) / d), u = p.limita((t - T0) / (n * d)), m = t < T0 ? 0 : Math.min(300, (Math.min(n, i + 1)) * 60), come = t > T0 && u < 1, abre = come ? 0.42 * Math.abs(Math.sin(((t - T0) / d) * Math.PI)) : 0.36 + 0.08 * Math.sin(t * 9), x = p.recorrido([[f.desde - 0.4, -300], [TIJERA + 0.2, 180], [T0, 260], [T0 + n * d, 620], [f.hasta + 0.6, 540]])(t);
  p.pantalla(c, { x: 540 + (come ? 9 * Math.sin(t * 60) : 0), y: 1040, zoom: p.recorrido([[f.desde - 0.4, 1], [T0, 1.08], [f.hasta + 0.6, 1.16]])(t) }, () => {
    e.fondo(c, { rayos: t * 14 }); if (m < 300) hoja(c, 730, 1120, 1.5, t, { mordida: m, boca: t > TIJERA ? "o" : "risa", mira: -1, ang: 0.05 * Math.sin(t * 24) * (t > TIJERA ? 1 : 0) }); tijera(c, x, 1160, 1.1, t, abre, { boca: u >= 1 ? "feliz" : "risa", mira: 1, cejas: 1, ang: 0.05 * Math.sin(t * 7) }); for (let k = 0; k < n; k++) { const T = T0 + k * d; for (let j = 0; j < 5; j++) { const q = p.rango(t, T, T + 0.8); if (q <= 0 || q >= 1) continue; c.save(); c.translate(520 + k * 80 + (j - 2) * 110 * q, 1100 - 420 * q + 900 * q * q + j * 30); c.rotate(q * 8 + j); c.globalAlpha = 1 - q * q; e.pieza(c, (g) => p.poligono(g, [[-28, -20], [26, -26], [30, 18], [-20, 26]]), "#ffffff", { grosor: 6 }); c.restore(); } }
  });
}
