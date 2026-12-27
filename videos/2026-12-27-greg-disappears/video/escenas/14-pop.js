// «And don't try it with an octopus. Its wires go out the back. No hole.» El pulpo, muy chulo, se señala sus ojos perfectos: cero agujeros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, entra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "and@14", POP = f.en("octopus"), CABLES = f.en("wires"), CAP = f.en("no");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [POP, 1.05], [CABLES, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#2f7fc9"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 16; i++) { const q = ((t * 0.22 + i / 16) % 1); c.strokeStyle = "rgba(255,255,255,0.55)"; c.lineWidth = 7; p.circulo(c, (i * 211) % 1080 + 20 * Math.sin(t * 2 + i), 2100 - 1600 * q, 16 + (i % 4) * 9); c.stroke(); } c.fillStyle = "#f0d9a0"; p.ovalo(c, 540, 2120, 1100, 180); c.fill(); const y = 1380 + 16 * w; for (let i = 0; i < 6; i++) { const q = i - 2.5, s = Math.sin(t * 4 + i); tira(c, [540 + q * 90, y + 210, 540 + q * 170, y + 420, 540 + q * 165 + 60 * s, y + 610 - 30 * Math.abs(q)], 66, "#ff7a9c"); } const n = t > CAP - 0.1; if (n) for (const d of [-1, 1]) tira(c, [540 + d * 200, y + 150, 540 + d * 420, y + 230, 540 + d * 330, y - 60 + 20 * w], 56, "#ff7a9c"); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(290, y + 170); g.quadraticCurveTo(210, y - 360, 540, y - 370); g.quadraticCurveTo(870, y - 360, 790, y + 170); g.quadraticCurveTo(540, y + 330, 290, y + 170); g.closePath(); }, "#ff7a9c")); ojos(c, 540, y - 20, 2.7, t, { boca: n ? "risa" : "feliz", cejas: 0.5, mira: n ? 0.7 * w : 0.3 }); letrero(c, 540, 840, n ? "0 holes" : t > CABLES - 0.2 ? "wires out the back" : "can't play", n ? 140 : 100, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? CAP - 0.1 : t > CABLES - 0.2 ? CABLES - 0.2 : POP), ang: 0.03 });
  });
}
