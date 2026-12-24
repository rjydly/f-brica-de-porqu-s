// «So what does? Walls. Or a car with a metal roof.» Una casa musculosa y un coche con capa aterrizan como superhéroes; el rayo se echa atrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, casa, coche, estallido, gente, rayo, rayos, sombra, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", PAREDES = f.en("walls"), COCHE = f.en("car"), METAL = f.en("metal");
export function pinta(c, t) {
  const h = p.rango(t, PAREDES - 0.25, PAREDES), q = p.rango(t, COCHE - 0.25, COCHE), [a, b] = tiembla(t, t > COCHE ? COCHE : PAREDES, 0.35, 24), w = Math.sin(t * 7), esp = t < PAREDES - 0.2;
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.14], [PAREDES, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#ff9d4c", "#ffab61"); c.fillStyle = "#d9743c"; c.fillRect(-900, 1880, 2900, 1300); if (esp) { rayo(c, 700, 1620, 1.05, t, { boca: "risa", mira: -0.6, brazos: [[-280, -240 + 20 * w], [300, -480]] }); gente(c, LOLA, { x: 330, suelo: 1960, alto: 860, pose: "piensa", cara: "duda", mira: 1, miraY: -0.6, t, giro: 0.04 * w }); return; } if (h > 0) { sombra(c, 400, 1546, 260); casa(c, 400, p.mezcla(300, 1540, h * h), 1.02, t, { brazos: 1, boca: "risa", mira: 0.6 }); } if (q > 0) { const Y = p.mezcla(500, 1960, q * q); sombra(c, 640, 1966, 360); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(440, Y - 440); g.quadraticCurveTo(200, Y - 400 + 40 * w, 60, Y - 330 + 60 * Math.sin(t * 9)); g.lineTo(80, Y - 90 + 40 * Math.sin(t * 9 + 1)); g.quadraticCurveTo(240, Y - 160, 440, Y - 180); g.closePath(); }, "#ff3b4e")); coche(c, 660, Y, 0.86, t, { cara: 1 }); } estallido(c, 400, 1540, 420, p.rango(t, PAREDES, PAREDES + 0.2), "#fff"); estallido(c, 660, 1940, 480, p.rango(t, COCHE, COCHE + 0.2), "#fff"); if (t > METAL) { const u = p.rango(t, METAL, METAL + 0.6); e.pieza(c, (g) => p.estrella(g, 640 + 130 * u, 1480, 4, 80 * Math.sin(Math.PI * u) + 1, 22 * Math.sin(Math.PI * u) + 1, t * 3), "#fff", { grosor: 7 }); }
  });
}
