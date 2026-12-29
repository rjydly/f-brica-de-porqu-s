// «Day one. Every plant on Earth stops making food.» Girasoles que buscan el Sol, dan la vuelta y se rinden.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, entra, estrelles, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "day@5", PLANTA = f.en("plant"), ATURA = f.en("stops");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1d1c4a"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t, 0.8); c.fillStyle = "#3a3560"; c.fillRect(-900, 2000, 2900, 1200); const u = p.suaviza(p.rango(t, ATURA - 0.1, FIN)); [[200, 0.72], [540, 1.05], [880, 0.72]].forEach(([x, s], i) => { const a = (1 - u) * 0.5 * Math.sin(t * 4 + i) + u * [-1, 0.45, 1][i], H = 620 * s, cx = x + Math.sin(a) * 210 * s, cy = 2040 - H + 150 * u * s; tira(c, [x, 2060, x, 2040 - H * 0.6, cx, cy], 34 * s, "#5fae4a"); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, x + q * 78 * s, 1900 - 60 * s + 50 * u, 84 * s, 34 * s, q * (-0.4 + 0.9 * u)), "#5fae4a"); }); c.save(); c.translate(cx, cy); c.rotate(a); c.scale(s, s); e.objeto(c, (c) => { for (let k = 0; k < 12; k++) { c.save(); c.rotate(k * Math.PI / 6); e.pieza(c, (g) => p.ovalo(g, 0, -150, 38, 74), u > 0.6 ? "#d9a83a" : "#ffd23f"); c.restore(); } e.bola(c, 0, 0, 118, "#8a5a34"); }); if (i === 1) ojos(c, 0, 0, 0.62, t, { mira: Math.sin(t * 4), boca: u > 0.4 ? "mal" : "o" }); c.restore(); }); letrero(c, 540, 850, t > ATURA - 0.15 ? "NO MORE FOOD" : t > PLANTA - 0.4 ? "every plant" : "DAY 1", t > ATURA - 0.15 ? 106 : 146, { fondo: t > ATURA - 0.15 ? "#ff3b4e" : t > PLANTA - 0.4 ? "#8fe05c" : "#fff", color: t > ATURA - 0.15 ? "#fff" : undefined, k: entra(t, t > ATURA - 0.15 ? ATURA - 0.1 : t > PLANTA - 0.4 ? PLANTA - 0.25 : f.desde + 0.1), ang: 0.03 });
  });
}
