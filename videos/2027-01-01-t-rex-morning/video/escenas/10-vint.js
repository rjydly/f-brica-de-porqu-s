// «You can run faster than that. For almost twenty seconds.» Nora corre como nunca; a los veinte segundos se ahoga.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NO, trex, carrer, sombra, rayas, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "you@10", RAPID = f.en("faster"), VINT = f.en("twenty"), SEG = f.en("seconds");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [VINT, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > VINT - 0.35; if (!n) { const v = (t - f.desde) * 760; carrer(c, t, { x: v }); rayas(c, t, { y0: 1250, y1: 2000, n: 9, dir: -1, color: "rgba(255,255,255,0.6)" }); trex(c, 130 - 110 * (t - f.desde), 1960, 0.5, t, { pas: t * 4.2, boca: 0.2 }); sombra(c, 680, 2130, 180); gente(c, NO, { x: 680, suelo: 2120 - 30 * Math.abs(Math.sin(t * 13)), alto: 940, pose: "corre", ritmo: 1.4, cara: "feliz", mira: 0.7, t }); } else { carrer(c, t, { x: 300 }); sombra(c, 560, 2130, 200); const h = gente(c, NO, { x: 560, suelo: 2120, alto: 960 + 16 * Math.sin(t * 9), pose: "agachado", cara: "ahogo", sudor: true, tinte: ["#ff5a5a", 0.4], giro: 0.05 * Math.sin(t * 9), t }); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; c.fillStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; p.circulo(c, h.cabeza[0] + (i % 2 ? 1 : -1) * (h.radio + 30 + 100 * q), h.cabeza[1] + 50 - 40 * q, 16 + 24 * q); c.fill(); } } letrero(c, 540, 850, n ? "20 SECONDS" : "you're FASTER", n ? 146 : 122, { fondo: n ? "#ff3b4e" : "#8fe05c", color: n ? "#fff" : undefined, k: entra(t, n ? VINT - 0.25 : RAPID - 0.2), ang: 0.03 });
  });
}
