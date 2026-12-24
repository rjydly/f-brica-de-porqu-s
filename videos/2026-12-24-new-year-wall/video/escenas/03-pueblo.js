// «Two thousand years ago, a small town called Segeda started building a wall.» El calendario gira hacia atrás; un pueblecito en la colina, y el vecino pone piedra sobre piedra silbando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { colinas, muralla, piedra, polvo, sombra, texto, vecino } from "../comun.js";
const f = voz.frase(3);
export const empieza = "two@3", ANYOS = f.en("ago"), SEGEDA = f.en("segeda"), PONE = f.en("building"), MURO = f.en("wall");
export function pinta(c, t) {
  const w = Math.sin(t * 9), d = 0.62, T0 = MURO - 2.2, i = Math.max(0, Math.floor((t - T0) / d)), u = p.limita((t - T0) / d - i), n = 6 + i, col = n % 6, fila = Math.floor(n / 6), px = 40 + col * 170 + (fila % 2) * 60 + 82, py = 1830 - (fila + 1) * 104 + 52, k = p.rebota(p.rango(t, SEGEDA - 0.06, SEGEDA + 0.16));
  p.pantalla(c, { x: p.recorrido([[f.desde, 420], [SEGEDA, 520], [f.hasta + 0.5, 600]])(t), y: p.recorrido([[f.desde, 920], [SEGEDA, 960], [PONE, 1090]])(t), zoom: p.recorrido([[f.desde, 1.5], [SEGEDA, 1.2], [PONE, 1.02], [f.hasta + 0.5, 1.12]])(t) }, () => {
    colinas(c, t); if (t < SEGEDA - 0.1) { const q = p.rango(t, f.desde, ANYOS); for (let j = 0; j < 3; j++) texto(c, 540 + (j - 1) * 210, 760 + 14 * Math.sin(t * 8 + j), q >= 0.96 ? "153 BC" : String(Math.abs(Math.round(p.mezcla(2027, -153, q)))), j === 1 ? 130 : 0.1, { color: "#ffffff", contorno: "#1f1b3d" }); } else { texto(c, 540, 770, "SEGEDA", 150, { color: "#ffd23c", contorno: "#1f1b3d", k, ang: -0.03 + 0.02 * w }); }
    muralla(c, 40, 1830, n); if (t > T0) polvo(c, px - 170, py + 40, 120, u); const vx = px + 40; sombra(c, vx + 90, 1900, 150); vecino(c, { x: vx + 90, suelo: 1896, alto: 760, pose: "quieto", cara: "contento", mira: -1, giro: -0.06 + 0.04 * w, t, manoI: [vx - 60, p.mezcla(1540, 1620, u)], manoD: [vx + 40, p.mezcla(1540, 1620, u)] }); e.objeto(c, (c) => piedra(c, p.mezcla(vx - 10, px, u), p.mezcla(1510, py, u * u), 0.9, 0.2 * (1 - u))); for (let j = 0; j < 2; j++) { const q = (t * 0.9 + j / 2) % 1; texto(c, vx + 200 + 60 * Math.sin(q * 5), 1130 - 230 * q, "♪", 90, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
