// «So why don't you see two black holes? Because your brain covers them up.» Un paisaje con dos agujeros negros; asoma el cerebro, pillado con el rodillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, PLA, rodet, cervell, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", NEGRES = f.en("black"), CERVELL = f.en("brain"), TAPA = f.en("covers");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [NEGRES, 1.06], [CERVELL - 0.2, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("because") - 0.05; c.fillStyle = PLA; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#fff"; for (const [x, y] of [[250, 620], [800, 700]]) { p.nube(c, x + 20 * Math.sin(t), y, 260, 110); c.fill(); } c.fillStyle = "#8fd66a"; p.ovalo(c, 250, 1980, 800, 480); c.fill(); c.fillStyle = "#74c250"; p.ovalo(c, 900, 2080, 760, 440); c.fill(); for (const q of [-1, 1]) { const k = (n ? 1 - p.rango(t, q < 0 ? TAPA - 0.1 : TAPA + 0.2, q < 0 ? TAPA + 0.15 : TAPA + 0.45) : p.rebota(p.rango(t, NEGRES - 0.4, NEGRES - 0.1)) * (t > NEGRES - 0.4 ? 1 : 0)), R = 170 * Math.max(0, k) + (k > 0 ? 6 * w : 0); if (R > 8) { c.fillStyle = "#1f1b3d"; p.circulo(c, 540 + q * 290, 1230, R); c.fill(); } } if (n) { const u = p.rebota(p.rango(t, CERVELL - 0.35, CERVELL - 0.05)) * (t > CERVELL - 0.35 ? 1 : 0), cx = p.mezcla(540, 640, p.rango(t, TAPA, FIN)); if (u > 0) { const a = t > TAPA - 0.1 ? Math.sin(t * 12) : 0, rx = t < TAPA + 0.15 ? 250 : 830; tira(c, [cx - 200, 1800, rx - 60, 1700, rx, 1520 + 70 * a], 44, "#ff9ec2"); rodet(c, rx, 1270 + 70 * a, 0, PLA, 1.1); cervell(c, cx, p.mezcla(2300, 1760, u), 1.05, t, { boca: "risa", cejas: -0.5, mira: t > TAPA ? 0 : -0.7, miraY: -0.5 }); } } letrero(c, 540, 860, n ? "nothing to see here" : "2 black holes?", n ? 96 : 118, { fondo: n ? "#ff9ec2" : "#fff", k: entra(t, n ? CERVELL - 0.1 : NEGRES - 0.2), ang: -0.03 });
  });
}
