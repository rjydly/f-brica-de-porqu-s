// «The ones who chewed heard it about a third less.» La barra de volumen, con la nota encima; el chicle le pega un mordisco de un tercio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { chicle, estallido, letrero, nota, rayos, sombra, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "the@9", MASCAN = f.en("chewed"), TERCIO = f.en("third");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, TERCIO - 0.08, TERCIO + 0.35)), H = 780, h = H * (1 - u / 3), y = 1940, w = Math.sin(t * 5), [dx, dy] = tiembla(t, TERCIO, 0.35, 22), X = p.mezcla(870, 650, p.latido(t, TERCIO, 0.22)), s = 1 - 0.3 * u;
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.03], [MASCAN, 1], [TERCIO, 1.06], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, "#3fb8a8", "#4cc4b4", 1500); sombra(c, 360, 1950, 210); e.objeto(c, (c) => { e.caja(c, 200, y - H, 320, H, 40, "#2b2038"); }); for (let i = 0; i < 9; i++) { const Y = y - 40 - (i + 1) * 78, on = (y - Y) < h - 4; c.fillStyle = on ? (i > 6 ? "#ff5c5c" : i > 4 ? "#ffd23f" : "#8fe05c") : "#4a4468"; c.globalAlpha = on ? 0.82 + 0.18 * Math.sin(t * 14 + i) : 1; c.beginPath(); c.roundRect(236, Y, 248, 58, 14); c.fill(); c.globalAlpha = 1; } nota(c, 350, y - h - 96 * s - (u > 0.5 ? 4 : 30 * Math.abs(Math.sin(t * 8))), 0.72 * s, t, { boca: u > 0 ? "mal" : "risa", cejas: u > 0 ? -0.9 : 0.6, mira: 0.8 }); sombra(c, X, 1960, 150); chicle(c, X, 1740, 1, t, { boca: Math.abs(t - TERCIO) < 0.25 ? "risa" : "feliz", cejas: 0.6, mira: -0.7, ang: -0.35 * p.latido(t, TERCIO, 0.2) + 0.03 * w, brazos: [[-140, 20], [140, u > 0.5 ? -120 + 14 * w : 60]] }); estallido(c, 540, 1300, 320, p.rango(t, TERCIO - 0.05, TERCIO + 0.2), "#ff9ac6"); if (u > 0.1) letrero(c, 760, 1130, "-1/3", 170, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, TERCIO, TERCIO + 0.22)), ang: 0.05 });
  });
}
