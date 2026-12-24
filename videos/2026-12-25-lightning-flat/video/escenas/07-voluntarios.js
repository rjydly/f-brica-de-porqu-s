// «Not a tent. Not a shed. Not a picnic shelter.» Los tres se presentan muy seguros; a cada uno le cae un rayo y se queda chamuscado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { chispa, destello, estallido, ojos, relampago, sombra, texto, tiembla, tormenta } from "../comun.js";
const f = voz.frase(7);
export const empieza = "not@7", TODOS = [f.en("tent"), f.en("shed"), f.en("shelter")];
const D = [(c, q) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-200, 0], [0, -340], [200, 0]], 14), q ? "#5a5566" : "#ff7a3d"); c.fillStyle = "#2b2438"; p.poligono(c, [[-44, 0], [0, -96], [44, 0]]); c.fill(); }, (c, q) => { e.caja(c, -160, -270, 320, 270, 8, q ? "#5a5566" : "#c98a52"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-200, -260], [160, -360], [200, -260]], 8), q ? "#3f3a4c" : "#8a5a34"); }, (c, q) => { for (const x of [-170, 140]) e.caja(c, x, -280, 34, 280, 6, q ? "#3f3a4c" : "#8a5a34"); e.caja(c, -110, -90, 220, 34, 8, q ? "#5a5566" : "#e8b56b"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-230, -250], [0, -390], [230, -250]], 10), q ? "#5a5566" : "#3fbf7f"); }];
export function pinta(c, t) {
  const n = TODOS.filter((T) => t > T + 0.12).length, ult = TODOS[Math.max(0, n - 1)] + 0.12, F = n ? relampago(t, ult) : 0, [a, b] = n ? tiembla(t, ult, 0.4, 26) : [0, 0], P = [[260, 1420], [800, 1560], [420, 1900]];
  p.pantalla(c, { x: 540 + a, y: 1200 + b, zoom: p.recorrido([[f.desde, 1.06], [TODOS[2], 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    tormenta(c, t, { y: 1250, flash: 0.6 * F }); P.forEach(([x, y], i) => { const T = TODOS[i] - 0.25, Z = TODOS[i] + 0.12, q = t > Z, k = t > T ? p.rebota(p.rango(t, T, T + 0.18)) : 0; if (k <= 0 && i > 0) return; const kk = i ? k : 1; sombra(c, x, y + 8, 220); c.save(); c.translate(x, y); c.scale(kk * 1.16, kk * 1.16 * (q ? 0.92 : 1 + 0.03 * Math.sin(t * 9))); e.objeto(c, (c) => D[i](c, q)); ojos(c, 0, i === 2 ? -300 : i ? -150 : -180, i === 2 ? 0.7 : 0.9, t, { boca: q ? "mal" : "risa", mira: q ? 0 : 0.5, cejas: q ? -0.8 : 0 }); c.restore(); if (q) for (let j = 0; j < 4; j++) { const u = (t * 0.8 + j / 4) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u); c.fillStyle = "#3a3648"; p.circulo(c, x + 40 * Math.sin(t * 3 + j * 2), y - 380 - 200 * u, 30 + 40 * u); c.fill(); c.restore(); } if (t > Z && t < Z + 0.35) chispa(c, x + 90, 360, x, y - 390, 1, { semilla: "v" + i, w: 42 }); estallido(c, x, y - 300, 330, p.rango(t, Z, Z + 0.2), "#ffe04a"); }); destello(c, F * 0.7);
  });
}
