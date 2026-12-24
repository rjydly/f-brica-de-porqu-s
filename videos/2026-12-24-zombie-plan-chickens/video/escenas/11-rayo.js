// «That’s the one that exists.» La gallina en primer plano, sobre un cielo de rayos: COC.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, gallina, texto, tiembla } from "../comun.js";
const f = voz.frase(11);
export const empieza = "that's@11", UNA = f.en("one"), EXISTE = f.en("exists");
export function pinta(c, t) {
  const [a, b] = tiembla(t, EXISTE, 0.5, 34), r = p.latido(t, UNA + 0.05, 0.2) + p.latido(t, EXISTE + 0.05, 0.3), k = p.rebota(p.rango(t, EXISTE - 0.04, EXISTE + 0.14));
  p.pantalla(c, { x: 540 + a, y: 1120 + b, zoom: p.recorrido([[f.desde, 1], [EXISTE, 1.16], [f.hasta + 0.5, 1.28]])(t) }, () => {
    c.fillStyle = p.mezclaColor("#3a2466", "#7a55c9", Math.min(1, r)); c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#2a1a4c"; for (let i = 0; i < 6; i++) { p.nube(c, -200 + ((i * 320 + t * 90) % 1700), 600 + (i % 2) * 90, 330, 130); c.fill(); } e.objeto(c, (c) => { [[UNA, 180], [EXISTE, 880]].forEach(([T, x]) => { const u = p.rango(t, T - 0.05, T + 0.4); if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u * u; e.pieza(c, (g) => p.poligono(g, [[x, 640], [x - 90, 980], [x - 10, 980], [x - 80, 1330], [x + 110, 920], [x + 30, 920], [x + 100, 640]]), "#ffe27a"); c.restore(); } }); }); c.fillStyle = "#1c1236"; c.beginPath(); c.ellipse(540, 2050, 900, 330, 0, 0, 7); c.fill(); gallina(c, 470, 1810, 1.6, t, { pico: k > 0 ? 0.6 + 0.4 * Math.sin(t * 20) : 0, ala: k > 0 ? 1 : 0.1 }); estallido(c, 372, 940, 320, p.rango(t, EXISTE - 0.04, EXISTE + 0.16), "#ffffff"); texto(c, 372, 940, "BAWK!", 132, { color: "#ffe27a", contorno: "#1f1b3d", k, ang: -0.06 + 0.03 * Math.sin(t * 26) });
  });
}
