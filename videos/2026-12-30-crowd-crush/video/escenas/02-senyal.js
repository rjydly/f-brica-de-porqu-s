// «It's the last song. Your best friend is holding your hand. And almost everyone here misses the first sign.» El escenario; las dos manos cogidas; el interrogante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, COLS, concert, espatlles, mans, texto, corazones, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", CANCO = f.en("song"), MA = f.en("hand"), SENYAL = f.en("sign");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t > f.en("your") - 0.05, b = t > f.en("and") - 0.05; if (!a) { concert(c, t); espatlles(c, t, 1720, 0.85, 0, 9); espatlles(c, t, 2010, 1.1, 60, 7); for (let i = 0; i < 5; i++) { const x = 130 + i * 205, h = 40 * Math.abs(Math.sin(t * 6 + i)); tira(c, [x, 1900, x + 10 * w, 1560 - h], 50, COLS[i]); e.objeto(c, (c) => e.bola(c, x + 10 * w, 1540 - h, 40, ["#ffd2b0", "#b97a50", "#eeb083", "#7d4b32", "#ffd2b0"][i])); } letrero(c, 540, 850, "LAST SONG!", 146, { fondo: "#ffd23f", k: entra(t, CANCO - 0.3), ang: -0.03 }); return; } if (!b) { fondo(c, "#3a2a7a", "#352672"); mans(c, 540, 1560, 1.35 + 0.05 * p.latido(t, MA, 0.4), t); corazones(c, 540, 1380, t); letrero(c, 540, 850, "best FRIEND", 140, { k: entra(t, f.en("friend") - 0.1), ang: 0.03 }); return; } c.fillStyle = "#1f1650"; c.fillRect(-900, -900, 2900, 3800); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; c.strokeStyle = "rgba(255,210,63," + 0.7 * (1 - q) + ")"; c.lineWidth = 14; p.circulo(c, 540, 1520, 150 + 420 * q); c.stroke(); } texto(c, 540, 1530, "?", 420, { color: "#ffd23f", ang: 0.06 * w }); espatlles(c, t, 2080, 1.0, 0, 8); letrero(c, 540, 850, "the FIRST sign", 122, { fondo: "#ffd23f", k: entra(t, SENYAL - 0.25), ang: -0.03 });
  });
}
