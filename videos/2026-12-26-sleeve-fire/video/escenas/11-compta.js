// «Don't stop after one. Keep going until it's completely out.» Un marcador cuenta vueltas; la llama encoge a cada una hasta quedar en un hilo de humo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, llama, salon, rueda, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "don't@11", UNA = f.en("one"), SIGUE = f.en("keep"), FUERA = f.en("completely");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [UNA, 1.03], [SIGUE, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const N = Math.max(1, Math.min(9, 1 + Math.floor((t - UNA) / ((FIN - UNA) / 7)))), fora = t > FUERA + 0.25, h = fora ? 0 : p.mezcla(420, 90, p.rango(t, UNA, FUERA + 0.2)); salon(c, t, { a: "#bfead2", b: "#b0e2c6", s: "#5aa07a" }); const x = 540 + 60 * Math.sin(t * 2.4); sombra(c, x, 1990, 420); llama(c, x + 90, 1790, h, t, { boca: h > 200 ? "o" : "mal", cejas: -0.9, mira: w }); if (fora) for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; c.fillStyle = "rgba(120,124,150," + 0.5 * (1 - q) + ")"; p.circulo(c, x + 90 + 40 * Math.sin(q * 6 + i), 1760 - 460 * q, 18 + 34 * q); c.fill(); } rueda(c, x, 1870, 1.06, fora ? 0 : t * 7, { t, tapa: !fora }); const k = 1 + 0.25 * p.latido((t - UNA) % ((FIN - UNA) / 7), 0.05, 0.16) * (t > UNA ? 1 : 0); e.objeto(c, (c) => { e.caja(c, 350, 940, 380, 290, 40, "#23306a"); }); texto(c, 540, 1080, String(N), 230, { color: "#ffd23f", k }); texto(c, 540, 1190, "turns", 62, { color: "#fff" }); if (fora) letrero(c, 540, 850, "out!", 140, { fondo: "#8fe05c", k: entra(t, FUERA + 0.25), ang: -0.04 });
  });
}
