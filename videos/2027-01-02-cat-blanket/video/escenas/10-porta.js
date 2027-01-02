// «Cut a door. Six inches. Big enough for a cat. Too small for that guy.» Un círculo se recorta; el gato asoma; el perrazo mira la puerta y no cabe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, gatCap, caixa, gos, sombra, flecha, rot } from "../comun.js";
const f = voz.frase(10);
export const empieza = "cut@10", TALLA = f.en("door"), SIS = f.en("Six"), CAB = f.en("Big"), AQUELL = f.en("guy");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AQUELL - 0.3, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#9fd8a8", "#96d0a0", 2040, "#62a870"); const u = p.rango(t, f.desde, TALLA + 0.15), o = p.rebota(p.rango(t, TALLA + 0.15, TALLA + 0.35)), g = t > f.en("too") - 0.05, v = g ? p.llega(p.rango(t, f.en("too") - 0.05, AQUELL)) : 0, X = p.mezcla(540, 330, v), s = p.mezcla(1.55, 1.0, v), z = g && t > AQUELL - 0.2 ? 7 * Math.sin(t * 22) * (t < AQUELL + 0.5 ? 1 : 0) : 0;
    if (g) { sombra(c, 790, 2050, 230); gos(c, p.mezcla(1400, 790, v) + 0.4 * z, 2046, 1.14, t, { mira: -0.9, miraY: 0.8, boca: "mal", cejas: -0.9 }); } sombra(c, X, 2096, 300 * s); const k = t > CAB - 0.1 ? p.rebota(p.rango(t, CAB - 0.1, CAB + 0.15)) : 0; caixa(c, X + z, 2090, s, t, { porta: u < 1 ? 0 : o, dins: (c) => { if (k > 0) gatCap(c, 0, -140 + 200 * (1 - k), 0.66, t, { boca: g ? "risa" : "feliz", mira: g ? 0.9 : 0, miraY: g ? -0.6 : 0 }); } });
    if (u < 1) { c.strokeStyle = "#1f1b3d"; c.lineWidth = 16; c.setLineDash([36, 22]); c.beginPath(); c.arc(X, 2090 - 165 * s, 118 * s, -1.57, -1.57 + 6.283 * u); c.stroke(); c.setLineDash([]); const a = -1.57 + 6.283 * u, x = X + 118 * s * Math.cos(a), y = 2090 - 165 * s + 118 * s * Math.sin(a); c.save(); c.translate(x, y); c.rotate(0.6); e.objeto(c, (c) => { e.pieza(c, (q) => p.poligonoRedondo(q, [[0, 0], [-24, -60], [24, -60]], 5), "#c9cfe6"); e.caja(c, -32, -230, 64, 176, 22, "#ff5c5c"); }); c.restore(); }
    if (t > SIS - 0.1 && t < CAB - 0.1) { const q = p.llega(p.rango(t, SIS - 0.1, SIS + 0.2)), y = 2090 - 165 * s; for (const d of [0, 3.1416]) flecha(c, X, y, 150 * q, d, "#ffd23f", { ancho: 44 }); }
    rot(c, t, [[f.desde, "cut a DOOR"], [SIS - 0.1, "6 INCHES", "#ffd23f"], [CAB - 0.1, "cat-SIZED", "#8fe05c"], [f.en("too"), "NOT for him", "#ff3b4e", "#fff"]]);
  });
}
