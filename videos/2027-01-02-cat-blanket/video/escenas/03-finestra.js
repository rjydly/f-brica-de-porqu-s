// «Nine p.m. It's tiny. It's shaking. And it's looking right at you.» Nora en la sala; al otro lado del cristal, el gatito. Primer plano de sus ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, gatet, neu, sala, rellotge, sombra, rot, NORA } from "../comun.js";
const f = voz.frase(3);
export const empieza = "nine@3", PETIT = f.en("tiny"), TREMOLA = f.en("shaking"), MIRA = f.en("looking");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MIRA - 0.15, 1.05], [MIRA + 0.1, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < MIRA - 0.1) { sala(c, t, { fora: (c) => gatet(c, 810, 1560, 0.95, t, { tremola: t > TREMOLA - 0.1 ? 1.4 : 0.5, boca: "mal", cejas: -0.8, mira: -0.8 }) }); rellotge(c, 180, 1110, 110, 9); const u = p.rango(t, f.desde, PETIT), X = p.mezcla(120, 360, u); sombra(c, X, 2106, 170); gente(c, NORA, { x: X, suelo: 2100, alto: 860, pose: u < 1 ? "camina" : ["quieto", "boca", p.rango(t, TREMOLA - 0.2, TREMOLA + 0.1)], cara: t > TREMOLA - 0.1 ? "triste" : "duda", mira: 0.9, miraY: 0, t }); }
    else { c.fillStyle = "#262b66"; c.fillRect(-900, -900, 2900, 3900); neu(c, t, { n: 70, tam: 1.6 }); gatet(c, 540, 2780, 3.1, t, { tremola: 0.7, boca: "mal", cejas: -1, mira: 0, miraY: -0.25, pota: 0.9 + 0.1 * Math.sin(t * 6) }); c.fillStyle = "rgba(205,238,255,0.16)"; c.fillRect(-900, -900, 2900, 3900); for (const [x, y] of [[0, 2160], [1080, 2160], [0, 960], [1080, 960]]) { const G = c.createRadialGradient(x, y, 30, x, y, 400); G.addColorStop(0, "rgba(255,255,255,0.75)"); G.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = G; c.fillRect(x - 400, y - 400, 800, 800); } }
    rot(c, t, [[f.desde, "9:00 PM", "#1f1b3d", "#ffd23f"], [PETIT - 0.1, "so TINY"], [TREMOLA - 0.1, "SHAKING", "#8fdcff"], [MIRA - 0.1, "looking at YOU", "#ffd23f"]]);
  });
}
